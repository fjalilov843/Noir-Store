import { createContext } from "react";
import type { ToastItem, ToastType } from "../types/toastType";

export type ToastContextType = {
  toasts: ToastItem[];
  addToast: (
    type: ToastType,
    message: string,
    link?: ToastItem["link"],
  ) => void;
  removeToast: (id: string) => void;
};

export const ToastContext = createContext<ToastContextType | null>(null);
