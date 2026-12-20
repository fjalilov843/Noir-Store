import Btn from "./Btn";
import Eyebrow from "./Eyebrow";
import { useTranslation } from "react-i18next";

type EmptyProps = {
  onClear?: () => void;
  text?: string;
  title?: string;
  eyebrow?: string;
  className?: string;
};

const EmptyState = ({
  eyebrow,
  className,
  text,
  title,
  onClear,
}: EmptyProps) => {
  const { t } = useTranslation("ui");
  return (
    <div className={`noir-container ${className}`}>
      <div className="bg-surface border-line mt-8 flex flex-col items-center justify-center gap-4 border px-6 py-24 text-center sm:py-28">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="mt-4 text-5xl font-bold text-white">{title}</h3>
        <p className="text-muted mt-2 mb-2 max-w-[420px] text-lg">{text}</p>
        {onClear && (
          <Btn variant="secondary" onClick={onClear}>
            {t("emptyState.clearFilters")}
          </Btn>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
