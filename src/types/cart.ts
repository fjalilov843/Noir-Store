import type { ProductsType } from "./products";

export type CartItem = {
  product: ProductsType;
  quantity: number;
};
