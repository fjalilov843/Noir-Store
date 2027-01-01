import { Check, Info, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { ToastItem } from "../../types/toastType";

type ToastProps = {
  toast: ToastItem;
  onClose: (id: string) => void;
};

const icons = {
  success: Check,
  info: Info,
  error: X,
};

const TypeStyles: Record<ToastItem["type"], string> = {
  success: "border-lime/60 text-white shadow-lime [&>svg]:text-lime",
  error: "border-danger/60 text-white [&>svg]:text-danger",
  info: "border-border-light text-text-light [&>svg]:text-text-light",
};

const AUTO_DISMISS_MS = 3500;
const EXIT_DISMISS_MS = 200;

const Toast = ({ toast, onClose }: ToastProps) => {
  const Icon = icons[toast.type];

  const [isMounted, setIsMounted] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const isLeavingRef = useRef(false);
  const timeRef = useRef<number | null>(null);

  const handleClose = useCallback(() => {
    if (isLeavingRef.current) return;

    isLeavingRef.current = true;
    setIsLeaving(true);
    window.setTimeout(() => onClose(toast.id), EXIT_DISMISS_MS);
  }, [toast.id, onClose]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setIsMounted(true));
    timeRef.current = window.setTimeout(handleClose, AUTO_DISMISS_MS);

    return () => {
      cancelAnimationFrame(raf);
      if (timeRef.current) window.clearTimeout(timeRef.current);
    };
  }, [handleClose]);

  const handleMouseEnter = () => {
    if (timeRef.current) {
      window.clearTimeout(timeRef.current);
      timeRef.current = null;
    }
  };

  const handleMouseLeave = () => {
    if (isLeavingRef.current) return;
    timeRef.current = window.setTimeout(handleClose, AUTO_DISMISS_MS);
  };

  return (
    <div
      role={toast.type === "error" ? "alert" : "status"}
      aria-live={toast.type === "error" ? "assertive" : "polite"}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`bg-panel ease-smooth pointer-events-auto flex w-full max-w-[380px] items-start gap-3 border px-4 py-3 transition-all duration-200 sm:max-w-[420px] ${TypeStyles[toast.type]} ${
        isMounted && !isLeaving
          ? "translate-x-0 opacity-100"
          : "translate-x-full opacity-0"
      }`}
    >
      <Icon className="mt-0.5 shrink-0" size={18} strokeWidth={1.8} />

      <div className="flex flex-1 flex-col">
        <p className="text-md leading-normal break-words">{toast.message}</p>

        {toast.link && (
          <div className="mt-2">
            {toast.link.external ? (
              <a
                href={toast.link.to}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-lime text-md ease-smooth text-white underline underline-offset-2 transition-colors duration-200"
              >
                {toast.link.label}
              </a>
            ) : (
              <Link
                to={toast.link.to}
                onClick={handleClose}
                className="hover:text-lime text-md ease-smooth text-white underline underline-offset-2 transition-colors duration-200"
              >
                {toast.link.label}
              </Link>
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={handleClose}
        aria-label="Close notification"
        className="text-muted ease-smooth shrink-0 cursor-pointer transition-colors duration-200 hover:text-white"
      >
        <X className="shrink-0" size={16} strokeWidth={1.8} />
      </button>
    </div>
  );
};

export default Toast;
