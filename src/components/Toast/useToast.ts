import { useContext, useMemo } from "react";
import { ToastContext } from "./ToastContext";

export const useToast = () => {
  const ctx = useContext(ToastContext);

  if (!ctx) throw new Error("toast must be used within ToastProvider");

  return useMemo(
    () => ({
      success: (message: string) => ctx.addToast("success", message),
      error: (message: string) => ctx.addToast("error", message),
      info: (message: string) => ctx.addToast("info", message),
    }),
    [ctx.addToast],
  );
};

export const useToastState = () => {
  const ctx = useContext(ToastContext);

  if (!ctx) throw new Error("toast must be used within ToastProvider");

  return { toasts: ctx.toasts, remove: ctx.removeToast };
};
