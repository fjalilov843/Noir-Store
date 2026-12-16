import { useContext } from "react";
import { ToastContext } from "./ToastProvider";

export const useToast = () => {
  const ctx = useContext(ToastContext);

  if (!ctx) throw new Error("toast must be used within ToastProvider");

  return {
    toasts: ctx.toasts,
    success: (message: string) => ctx.addToast("success", message),
    error: (message: string) => ctx.addToast("error", message),
    info: (message: string) => ctx.addToast("info", message),
    remove: ctx.removeToast,
  };
};
