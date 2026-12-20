import { ArrowRight } from "lucide-react";
import Eyebrow from "../components/ui/Eyebrow";
import Btn from "../components/ui/Btn";
import { useTranslation } from "react-i18next";

const NotFoundPage = () => {
  const { t } = useTranslation("notFoundPage");
  return (
    <div className="noir-container flex min-h-[70vh] flex-col items-center justify-center py-16 text-center sm:py-20 lg:py-24">
      <Eyebrow>{t("notFound.eyebrow")}</Eyebrow>

      <h1
        className="font-heading leading-heading tracking-display mt-4 font-bold text-white sm:mt-6"
        style={{ fontSize: "clamp(80px, 18vw, 150px)" }}
      >
        404<span className="text-lime">.</span>
      </h1>

      <h2
        className="font-heading leading-heading tracking-heading mt-4 text-5xl font-semibold text-white sm:mt-6"
        style={{ fontSize: "clamp(28px, 4vw, 39px)" }}
      >
        {t("notFound.title")}
      </h2>

      <p className="text-md text-muted mt-3 max-w-md sm:mt-4">
        {t("notFound.description")}
      </p>

      <Btn
        variant="lime"
        to="/products"
        icon={<ArrowRight size={16} />}
        className="mt-8 sm:mt-10"
      >
        {t("notFound.cta")}
      </Btn>
    </div>
  );
};

export default NotFoundPage;
