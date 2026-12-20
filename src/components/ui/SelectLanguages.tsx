import { useEffect, useId, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Check, ChevronDown, Globe } from "lucide-react";

const LANGS = ["tg", "en", "ru", "ar", "zh-CN"] as const;
type Lang = (typeof LANGS)[number];

const LANG_LABELS: Record<Lang, string> = {
  tg: "TJ",
  en: "EN",
  ru: "RU",
  ar: "AR",
  "zh-CN": "ZH",
};

const LANG_NAMES: Record<Lang, string> = {
  tg: "Тоҷикӣ",
  en: "English",
  ru: "Русский",
  ar: "العربية",
  "zh-CN": "中文",
};

function normalizeLang(lng?: string): Lang {
  if (lng && (LANGS as readonly string[]).includes(lng)) return lng as Lang;
  const base = (lng ?? "").split("-")[0];
  const match = LANGS.find((l) => l.split("-")[0] === base);
  return match ?? "en";
}
const SelectLanguages = () => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const current = normalizeLang(i18n.resolvedLanguage ?? i18n.language);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const select = (lng: Lang) => {
    if (lng !== current) void i18n.changeLanguage(lng);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={t("header.language", "Language")}
        onClick={() => setOpen((v) => !v)}
        className="group border-line bg-surface text-md text-text ease-smooth hover:border-border-hover hover:bg-surface-hover focus-visible:ring-lime/70 flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-medium tracking-wide transition-colors duration-300 hover:text-white focus-visible:ring-2 focus-visible:outline-none"
      >
        <Globe
          className="text-muted ease-smooth group-hover:text-lime h-3.5 w-3.5 transition-colors duration-300"
          strokeWidth={1.75}
        />
        <span>{LANG_LABELS[current]}</span>
        <ChevronDown
          className={`text-muted ease-smooth group-hover:text-lime h-3 w-3 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
          strokeWidth={2}
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={t("header.language", "Language")}
          className="border-border bg-panel absolute top-full right-0 z-50 mt-2 min-w-[160px] rounded-xl border p-1 shadow-lg"
        >
          {LANGS.map((lng) => {
            const active = lng === current;
            return (
              <li key={lng} role="none">
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => select(lng)}
                  className={`text-md ease-smooth focus-visible:ring-lime/70 flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition-colors duration-300 focus-visible:ring-2 focus-visible:outline-none ${
                    active
                      ? "bg-surface text-white"
                      : "text-text hover:bg-surface-hover hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="tracking-label text-muted w-6 text-xs">
                      {LANG_LABELS[lng]}
                    </span>
                    <span>{LANG_NAMES[lng]}</span>
                  </span>
                  {active && (
                    <Check
                      className="text-lime h-3.5 w-3.5"
                      strokeWidth={2.25}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default SelectLanguages;
