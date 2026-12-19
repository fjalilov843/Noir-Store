import { createContext } from "react";
import type { CartItem } from "../types/cart";
import type { ProductsType } from "../types/products";

export type CartContextValue = {
  items: CartItem[];
  addItem: (product: ProductsType) => void;
  removeItem: (id: string | number) => void;
  increase: (id: string | number) => void;
  decrease: (id: string | number) => void;
  clear: () => void;
  totalCount: number;
  totalPrice: number;
};

export const CartContext = createContext<CartContextValue | null>(null);
