import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type ButtonVariant = "secondary" | "lime" | "danger" | "dangerBg";

type ButtonProps = {
  children: ReactNode;
  icon?: ReactNode;
  to?: string;
  type?: "submit" | "button";
  onClick?: () => void;
  variant?: ButtonVariant;
  className?: string;
  disabled?: boolean;
};

const variants: Record<ButtonVariant, string> = {
  lime: "bg-lime text-lime-dark border border-transparent hover:bg-lime-hover focus-visible:outline-lime",
  secondary:
    "bg-transparent text-white border border-border-light hover:border-lime hover:text-lime focus-visible:outline-lime",
  danger:
    "bg-transparent text-muted border border-border hover:border-danger hover:text-danger focus-visible:outline-danger",
  dangerBg:
    "bg-danger text-bg border border-transparent hover:bg-danger-light focus-visible:outline-danger",
};

const base =
  "inline-flex items-center justify-center gap-2 px-5 py-3 text-md font-semibold tracking-normal hover:-translate-y-0.5 transition-all duration-300 ease-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer";

const Btn = ({
  children,
  icon,
  type = "button",
  disabled,
  to,
  onClick,
  variant = "lime",
  className = "",
}: ButtonProps) => {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
        {icon}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
    >
      {children}
      {icon}
    </button>
  );
};

export default Btn;
