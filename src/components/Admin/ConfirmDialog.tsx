import { Loader2, Trash, X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import Eyebrow from "../ui/Eyebrow";
import { useTranslation } from "react-i18next";
import Btn from "../ui/Btn";

type Props = {
  children?: React.ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
  isPending?: boolean;
  error?: string;
  confirmLabel?: string;
  cancelLabel?: string;
};

const ConfirmDialog = ({
  children,
  onConfirm,
  onCancel,
  error,
  isPending,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
}: Props) => {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const { t } = useTranslation("admin");
  const { t: tCommon } = useTranslation();

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  const handleCancel = () => {
    if (isPending) return;
    ref.current?.close();
  };

  return (
    <dialog
      ref={ref}
      onCancel={(e) => isPending && e.preventDefault()}
      onClose={onCancel}
      aria-labelledby={titleId}
      className="bg-panel-light border-border-hover m-auto w-[calc(100%-32px)] max-w-[430px] overflow-hidden border p-0 opacity-0 transition-all transition-discrete duration-200 ease-out backdrop:bg-black/50 open:opacity-100 starting:open:opacity-0"
    >
      <div className="flex flex-col gap-[clamp(12px,1.6vw,18px)] p-[clamp(20px,3vw,28px)]">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <Eyebrow>{t("delete.eyebrow")}</Eyebrow>
            <h2
              id={titleId}
              className="font-heading leading-heading mt-1.5 text-[clamp(22px,2.8vw,32px)] font-bold tracking-normal break-words text-white"
            >
              {t("delete.title")}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCancel}
            disabled={isPending}
            aria-label="Close"
            className="text-muted hover:text-lime ease-smooth cursor-pointer p-1 transition-colors duration-300 disabled:cursor-default disabled:opacity-50"
          >
            <X className="size-5" strokeWidth={1.5} />
          </button>
        </div>

        {children && (
          <div className="text-muted-light font-sans text-base tracking-[0.05em]">
            {children}
          </div>
        )}

        {error && (
          <p
            role="alert"
            className="border-danger/40 bg-danger/10 text-danger border px-4 py-2 font-sans text-base"
          >
            {tCommon(error, { defaultValue: error })}
          </p>
        )}

        <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
          <Btn
            type="button"
            variant="secondary"
            onClick={handleCancel}
            disabled={isPending}
            className="w-full sm:w-auto"
          >
            {cancelLabel}
          </Btn>

          <Btn
            variant="dangerBg"
            type="button"
            icon={<Trash className="size-4" />}
            onClick={onConfirm}
            disabled={isPending}
            className="w-full sm:w-auto"
          >
            {isPending && <Loader2 className="size-4 animate-spin" />}
            {confirmLabel}
          </Btn>
        </div>
      </div>
    </dialog>
  );
};

export default ConfirmDialog;
