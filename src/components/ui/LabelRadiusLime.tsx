import type { ReactNode } from "react";

type sizeLabel = "2xs" | "xs" | "sm" | "md" | "base";
type color = "white" | "muted" | "text-light";

type LabelProps = {
  children: ReactNode;
  size?: sizeLabel;
  color?: color;
};

const LabelRadiusLime = ({ children, size, color }: LabelProps) => {
  return (
    <p className="text-text-light tracking-label flex items-center gap-3 uppercase">
      <span className="bg-lime shadow-lime inline-block h-[7px] w-[7px] shrink-0 rounded-full" />
      <span className={`tracking-micro text-muted text-${color} text-${size}`}>
        {children}
      </span>
    </p>
  );
};

export default LabelRadiusLime;
