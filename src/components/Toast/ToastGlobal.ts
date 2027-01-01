import type { ToastItem, ToastType } from "../../types/toastType";

type AddToast = (
  type: ToastType,
  message: string,
  link?: ToastItem["link"],
) => void;

let ToastRef: AddToast | null = null;

export const handleAddToast = (fn: AddToast | null) => {
  ToastRef = fn;
};

export const toast = {
  success: (message: string, link?: ToastItem["link"]) =>
    ToastRef?.("success", message, link),
  error: (message: string, link?: ToastItem["link"]) =>
    ToastRef?.("error", message, link),
  info: (message: string, link?: ToastItem["link"]) =>
    ToastRef?.("info", message, link),
};
