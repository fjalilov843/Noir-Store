import type { CSSProperties, ElementType, ReactNode } from "react";
import { useReveal } from "../../hooks/useReveval";

type Direction = "up" | "down" | "left" | "right" | "none";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  direction?: Direction;
  distance?: number;
  delay?: number;
  duration?: number;
  ease?: string;
  once?: boolean;
  threshold?: number;
  rootMargin?: string;
  scale?: number;
  rotate?: number;
  blur?: boolean;
  className?: string;
  style?: CSSProperties;
};

const directionMap: Record<Direction, (d: number) => string> = {
  up: (d) => `translate3d(0, ${d}px, 0)`,
  down: (d) => `translate3d(0, -${d}px, 0)`,
  left: (d) => `translate3d(${d}px, 0, 0)`,
  right: (d) => `translate3d(-${d}px, 0, 0)`,
  none: () => "translate3d(0, 0, 0)",
};

const Reveal = ({
  children,
  as: Tag = "div",
  direction = "up",
  distance = 16,
  delay = 0,
  duration = 500,
  ease = "cubic-bezier(0.2, 0.7, 0.2, 1)",
  once = true,
  threshold = 0,
  rootMargin = "0px 0px -10% 0px",
  scale = 1,
  rotate = 0,
  blur = false,
  className = "",
  style,
}: RevealProps) => {
  const { ref, visible } = useReveal({ threshold, rootMargin, once });

  const hiddenTransform = `${directionMap[direction](distance)} scale(${scale}) rotate(${rotate}deg)`;

  return (
    <Tag
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: ease,
        transform: visible ? "none" : hiddenTransform,
        opacity: visible ? 1 : 0,
        filter: blur && !visible ? "blur(8px)" : undefined,
        ...style,
      }}
      className={`transition-all will-change-transform motion-reduce:transition-none ${className}`}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
