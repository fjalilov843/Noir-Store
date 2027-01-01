import axios from "axios";
import type { ProductsType } from "../types/products";

const productsApi = axios.create({
  baseURL: "https://auth-api-lake.vercel.app",
  timeout: 10000,
});

productsApi.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refreshToken = localStorage.getItem("refresh_token");
      if (!refreshToken) {
        localStorage.removeItem("token");
        window.location.href = "/login";
        return Promise.reject(error);
      }
      try {
        const res = await axios.post(
          "https://auth-api-lake.vercel.app/auth/refresh",
          { refresh_token: refreshToken },
        );
        localStorage.setItem("token", res.data.access_token);
        localStorage.setItem("refresh_token", res.data.refresh_token);
        original.headers.Authorization = `Bearer ${res.data.access_token}`;
        return productsApi(original);
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("refresh_token");
        window.location.href = "/login";
        return Promise.reject(error);
      }
    }
    return Promise.reject(error);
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
