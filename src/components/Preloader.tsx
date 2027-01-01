import { useEffect, useState } from "react";

const DURATION = 1200; // время загрузки, мс
const EXIT = 700; // должно совпадать с duration-700
const KEY = "preloader-shown";

const Preloader = () => {
  const [hidden, setHidden] = useState(
    () => sessionStorage.getItem(KEY) === "1",
  );
  const [progress, setProgress] = useState(0);
  const done = progress === 100;

  useEffect(() => {
    if (hidden) return;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / DURATION));
      setProgress(Math.round((1 - (1 - t) ** 3) * 100)); // плавное замедление
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [hidden]);

  useEffect(() => {
    if (hidden || done) return;

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [hidden, done]);

  useEffect(() => {
    if (!done) return;

    const timer = setTimeout(() => {
      sessionStorage.setItem(KEY, "1");
      setHidden(true);
    }, EXIT);

    return () => clearTimeout(timer);
  }, [done]);

  if (hidden) return null;

  return (
    <div
      role="status"
      aria-label="Загрузка"
      className={`animate-preloader-bg ease-smooth fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-[linear-gradient(-45deg,var(--color-bg),color-mix(in_srgb,var(--color-lime)_25%,var(--color-bg)),var(--color-bg),var(--color-surface-hover))] bg-[length:400%_400%] transition-transform duration-700 ${
        done ? "-translate-y-full" : ""
      }`}
    >
      <div className="border-line border-t-lime size-16 animate-spin rounded-full border-4" />

      <p className="font-heading text-7xl font-bold text-white tabular-nums">
        {progress}%
      </p>

      <div className="bg-line h-1 w-56 overflow-hidden rounded-full">
        <div
          className="bg-lime shadow-lime h-full"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default Preloader;
