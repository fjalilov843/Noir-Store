export type ToastType = "error" | "success" | "info";

export type ToastItem = {
  id: string;
  type: ToastType;
  message: string;
};
