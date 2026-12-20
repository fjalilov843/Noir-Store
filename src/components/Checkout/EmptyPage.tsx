import { ArrowRight } from "lucide-react";
import Btn from "../ui/Btn";
import Eyebrow from "../ui/Eyebrow";
import { useTranslation } from "react-i18next";

const EmptyPage = () => {
  const { t } = useTranslation("checkout");
  return (
    <div className="border-line mt-6 flex flex-col items-start gap-4 border-t pt-10 sm:mt-8 sm:gap-5 sm:pt-12 lg:mt-10">
      <Eyebrow>{t("emptyPage.eyebrow")}</Eyebrow>
      <h2
        className="font-heading leading-heading tracking-heading text-7xl font-bold text-white"
        style={{ fontSize: "clamp(36px, 5vw, 48px)" }}
      >
        {t("emptyPage.title")}
        <span className="text-lime">.</span>
      </h2>
      <p className="text-muted max-w-md text-lg">
        {t("emptyPage.description")}
      </p>
      <Btn
        variant="lime"
        to="/products"
        icon={<ArrowRight size={16} />}
        className="mt-2 w-full sm:w-auto"
      >
        {t("emptyPage.cta")}
      </Btn>
    </div>
  );
};

export default EmptyPage;
