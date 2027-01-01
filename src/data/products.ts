import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import type { ProductsType } from "../types/products";
import { refreshRequest } from "./authApi";

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

const baseURL =
  import.meta.env.VITE_API_URL || "https://auth-api-tau-neon.vercel.app";

const productsApi = axios.create({
  baseURL,
  timeout: 10000,
});

let refreshPromise: Promise<{
  access_token: string;
  refresh_token?: string;
}> | null = null;

function runRefresh(refreshToken: string) {
  if (!refreshPromise) {
    refreshPromise = refreshRequest(refreshToken).finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}

productsApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

productsApi.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const original = error.config as RetryConfig | undefined;
    if (!original) return Promise.reject(error);

    const isUnauthorized = error.response?.status === 401;
    const isAuthEndpoint =
      original.url?.includes("/login") || original.url?.includes("/refresh");
    const isRetry = original._retry;

    if (!isUnauthorized || isRetry || isAuthEndpoint) {
      return Promise.reject(error);
    }

    const refreshToken = localStorage.getItem("refresh_token");
    if (!refreshToken) {
      localStorage.removeItem("token");
      return Promise.reject(error);
    }

    original._retry = true;

    try {
      const data = await runRefresh(refreshToken);

      localStorage.setItem("token", data.access_token);
      if (data.refresh_token) {
        localStorage.setItem("refresh_token", data.refresh_token);
      }

      original.headers.Authorization = `Bearer ${data.access_token}`;
      return productsApi(original);
    } catch (refreshError) {
      localStorage.removeItem("token");
      localStorage.removeItem("refresh_token");
      return Promise.reject(refreshError);
    }
  },
);

export async function getProducts(): Promise<ProductsType[]> {
  const res = await productsApi.get<ProductsType[]>("/products");
  return res.data;
}

export async function getProduct(id: number): Promise<ProductsType> {
  const res = await productsApi.get<ProductsType>(`/products/${id}`);
  return res.data;
}

export async function addProduct(
  product: Omit<ProductsType, "id">,
): Promise<ProductsType> {
  const res = await productsApi.post<ProductsType>("/products", product);
  return res.data;
}

export async function deleteProduct(id: number): Promise<void> {
  await productsApi.delete(`/products/${id}`);
}

export async function editProduct(
  id: number,
  product: Omit<ProductsType, "id">,
): Promise<ProductsType> {
  const res = await productsApi.put<ProductsType>(`/products/${id}`, product);
  return res.data;
}
