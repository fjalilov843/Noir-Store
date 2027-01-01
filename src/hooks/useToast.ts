import { useContext, useMemo } from "react";
import { ToastContext } from "../context/ToastContext";
import type { ToastItem } from "../types/toastType";

export const useToast = () => {
  const ctx = useContext(ToastContext);

  if (!ctx) throw new Error("toast must be used within ToastProvider");

  return useMemo(
    () => ({
      success: (message: string, link?: ToastItem["link"]) =>
        ctx.addToast("success", message, link),
      error: (message: string, link?: ToastItem["link"]) =>
        ctx.addToast("error", message, link),
      info: (message: string, link?: ToastItem["link"]) =>
        ctx.addToast("info", message, link),
    }),
    [ctx.addToast],
  );
};

export const useToastState = () => {
  const ctx = useContext(ToastContext);

  if (!ctx) throw new Error("toast must be used within ToastProvider");

  return { toasts: ctx.toasts, remove: ctx.removeToast };
};
