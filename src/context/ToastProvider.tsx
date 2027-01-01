import { useCallback, useEffect, useState, type ReactNode } from "react";
import type { ToastItem, ToastType } from "../types/toastType";
import { ToastContext } from "./ToastContext";
import { handleAddToast } from "../components/Toast/ToastGlobal";

const MAX_TOASTS = 4;

const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const createId = () => {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
      return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  };

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((el) => el.id !== id));
  }, []);

  const addToast = useCallback(
    (type: ToastType, message: string, link?: ToastItem["link"]) => {
      const id = createId();

      setToasts((prev) => {
        const next = [...prev, { id, type, message, link }];
        return next.length > MAX_TOASTS
          ? next.slice(next.length - MAX_TOASTS)
          : next;
      });
    },
    [],
  );
  useEffect(() => {
    handleAddToast(addToast);
    return () => handleAddToast(null);
  }, []);
  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
};

export default ToastProvider;
