import Toast from "./Toast";
import { useToastState } from "../../hooks/useToast";

const ToastContainer = () => {
  const { toasts, remove } = useToastState();

  return (
    <div className="pointer-events-none fixed inset-x-0">
      {toasts.map((el) => (
        <Toast key={el.id} toast={el} onClose={remove} />
      ))}
    </div>
  );
};

export default ToastContainer;
