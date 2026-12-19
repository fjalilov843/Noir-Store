import Toast from "./Toast";
import { useToastState } from "../../hooks/useToast";

const ToastContainer = () => {
  const { toasts, remove } = useToastState();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-3 px-4 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end sm:px-0">
      {toasts.map((el) => (
        <Toast key={el.id} toast={el} onClose={remove} />
      ))}
    </div>
  );
};

export default ToastContainer;
