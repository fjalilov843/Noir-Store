import { useTranslation } from "react-i18next";
import Eyebrow from "../ui/Eyebrow";

const BelieveSection = () => {
  const { t } = useTranslation("home");
  return (
    <div className="noir-container border-line mb-[20px] flex flex-col items-start justify-between gap-6 border-b py-20 sm:py-28 md:flex-row md:items-start md:gap-8 lg:gap-16">
      <Eyebrow>{t("believeSection.eyebrow")}</Eyebrow>

      <p className="max-w-[760px] text-4xl text-white">
        {t("believeSection.line1")}{" "}
        <span className="text-lime">{t("believeSection.line2")}</span>
      </p>

      <span className="text-muted hidden shrink-0 text-6xl md:block">N.</span>
    </div>
  );
};

export default BelieveSection;
