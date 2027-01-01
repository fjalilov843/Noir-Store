import type { InputHTMLAttributes, ReactNode } from "react";

type FieldProps = {
  htmlFor?: string;
  label: string;
  error?: string;
  children?: ReactNode;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "id">;

const Field = ({
  htmlFor,
  label,
  error,
  children,
  className,
  ...inputProps
}: FieldProps) => {
  const inputClass = `bg-surface placeholder:text-muted-dark ease-smooth w-full min-w-0 border px-[clamp(12px,1.6vw,16px)] py-[clamp(10px,1.4vw,12px)] font-sans text-lg text-white transition-colors duration-200 focus:outline-none ${
    error
      ? "border-danger focus:border-danger"
      : "border-border hover:border-border-hover focus:border-lime"
  }`;

  return (
    <div
      className={`flex w-full min-w-0 flex-col gap-[clamp(6px,1.2vw,8px)] ${className ?? ""}`}
    >
      <label
        htmlFor={htmlFor}
        className="tracking-label text-muted text-sm font-semibold break-words uppercase"
      >
        {label}
      </label>

      {children ?? (
        <input
          id={htmlFor}
          {...inputProps}
          aria-invalid={error ? "true" : "false"}
          className={inputClass}
        />
      )}

      {error && (
        <p role="alert" className="text-danger text-sm break-words">
          {error}
        </p>
      )}
    </div>
  );
};

export default Field;
