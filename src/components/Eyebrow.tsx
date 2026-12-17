import type { ReactNode } from "react";

type EyeBrowProps = {
  children: ReactNode;
};

const Eyebrow = ({ children }: EyeBrowProps) => {
  return (
    <span className="tracking-micro text-muted text-sm font-semibold uppercase">
      {children}
    </span>
  );
};

export default Eyebrow;
