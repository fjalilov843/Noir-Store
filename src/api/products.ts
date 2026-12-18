import axios from "axios";
import type { ProductsType } from "../types/products";

const productsApi = axios.create({
  baseURL: "https://6a9aa6aa9a7ec1b817d27506.mockapi.io/api/v1",
  headers: { "Content-Type": "application/json" },
});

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
