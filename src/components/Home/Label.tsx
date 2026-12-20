import { useTranslation } from "react-i18next";
import Eyebrow from "../ui/Eyebrow";
import ProductList from "./ProductList";

const Label = () => {
  const { t } = useTranslation("home");
  return (
    <section className="noir-container py-24 sm:py-28">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end md:gap-8">
        <div>
          <Eyebrow>{t("label.eyebrow")}</Eyebrow>
          <h3 className="mt-2 text-[clamp(36px,8vw,60px)] leading-[1.05] tracking-tight text-white">
            {t("label.title")}
          </h3>
        </div>

        <p className="text-muted text-md max-w-[360px]">
          {t("label.description")}
        </p>
      </div>

      <ProductList />
    </section>
  );
};

export default Label;
