import type { InputHTMLAttributes } from "react";

type FieldType = {
  label: string;
  error?: string;
  className?: string;
} & InputHTMLAttributes<HTMLInputElement>;

const Field = ({ label, error, className, ...inputProps }: FieldType) => {
  return (
    <label className={`flex w-full flex-col gap-2 ${className ?? ""}`}>
      <span className="tracking-label text-muted text-sm font-semibold uppercase">
        {label}
      </span>
      <input
        {...inputProps}
        aria-invalid={error ? "true" : "false"}
        className={`bg-surface placeholder:text-muted-dark ease-smooth w-full border px-4 py-3 text-lg text-white transition-colors duration-200 focus:outline-none ${
          error
            ? "border-danger focus:border-danger"
            : "border-border hover:border-border-hover focus:border-lime"
        }`}
      />
      {error && (
        <span className="text-danger text-sm" role="alert">
          {error}
        </span>
      )}
    </label>
  );
};

export default Field;
