import { useTranslation } from "react-i18next";
import Eyebrow from "../ui/Eyebrow";

const ProductLabel = () => {
  const { t, i18n } = useTranslation("products");
  const isCompact = i18n.resolvedLanguage === "en";

  return (
    <div className="noir-container py-16 sm:py-20">
      <Eyebrow>{t("productLabel.eyebrow")}</Eyebrow>
      <br />
      <br />

      <h2
        className={`mt-4 mb-2 max-w-[650px] text-[clamp(48px,8vw,100px)] font-bold text-white ${
          isCompact ? "leading-[0.5]" : "leading-[0.95]"
        }`}
      >
        {t("productLabel.titleLine1")}{" "}
        <span className="text-lime leading-normal font-bold">
          {t("productLabel.titleLine2")}
        </span>
      </h2>

      <p className="text-muted max-w-[480px] text-lg">
        {t("productLabel.description")}
      </p>
    </div>
  );
};

export default ProductLabel;
