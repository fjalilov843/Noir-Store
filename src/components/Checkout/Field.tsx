type FieldType = {
  placeholder?: string;
  label: string;
  type?: string;
  className?: string;
};

const Field = ({ label, placeholder, type, className }: FieldType) => {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="tracking-label text-muted text-sm font-semibold uppercase">
        {label}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        className="border-border bg-surface placeholder:text-muted-dark ease-smooth hover:border-border-hover focus:border-lime w-full border px-4 py-3 text-lg text-white transition-colors duration-200 focus:outline-none"
      />
    </label>
  );
};

export default Field;
