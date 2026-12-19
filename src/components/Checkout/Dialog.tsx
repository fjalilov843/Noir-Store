import { ArrowRight, Check } from "lucide-react";
import type { RefObject } from "react";
import { createPortal } from "react-dom";
import Eyebrow from "../ui/Eyebrow";
import Btn from "../ui/Btn";

type DialogProps = {
  dialog: RefObject<HTMLDialogElement | null>;
};

const Dialog = ({ dialog }: DialogProps) => {
  const closeDialog = () => {
    dialog.current?.close();
  };

  return createPortal(
    <dialog
      ref={dialog}
      aria-labelledby="dialog-title"
      className="border-line bg-panel ease-smooth backdrop:bg-bg/80 fixed m-auto flex w-[calc(100%-32px)] max-w-[440px] translate-y-1 flex-col items-center justify-center gap-4 border px-6 py-8 text-center text-white opacity-0 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.6)] transition-[opacity,translate,overlay,display] [transition-behavior:allow-discrete] duration-200 backdrop:backdrop-blur-[3px] backdrop:transition-[background,backdrop-filter] backdrop:duration-200 open:translate-y-0 open:opacity-100 sm:px-10 sm:py-12 [&[open]]:starting:translate-y-1 [&[open]]:starting:opacity-0 inset-0"
    >
      <button
        type="button"
        onClick={closeDialog}
        aria-label="Close dialog"
        className="border-border bg-surface-hover text-muted ease-smooth hover:border-border-hover focus-visible:ring-lime absolute top-3 right-3 grid size-9 cursor-pointer place-content-center border text-xl leading-none transition-colors duration-200 hover:text-white focus-visible:ring-2 focus-visible:outline-none"
      >
        &times;
      </button>

      <div className="bg-lime flex h-14 w-14 items-center justify-center rounded-full">
        <Check className="text-lime-dark" size={28} />
      </div>
      <Eyebrow>ORDER CONFIRMED</Eyebrow>
      <h2
        id="dialog-title"
        className="font-heading leading-heading tracking-heading text-4xl font-semibold text-white"
        style={{ fontSize: "clamp(28px, 4vw, 39px)" }}
      >
        Thank you for your order.
      </h2>
      <p className="text-muted max-w-sm text-base leading-relaxed">
        We've received your request and will get in touch shortly. A
        confirmation has been sent to your email.
      </p>
      <Btn
        variant="lime"
        to="/products"
        onClick={closeDialog}
        icon={<ArrowRight size={16} />}
        className="w-full sm:w-auto"
      >
        Continue shopping
      </Btn>
    </dialog>,
    document.body,
  );
};

export default Dialog;
