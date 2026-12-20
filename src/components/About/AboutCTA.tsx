import { ArrowRight } from "lucide-react";
import Btn from "../ui/Btn";
import { useTranslation } from "react-i18next";

const AboutCTA = () => {
  const { t } = useTranslation("about");
  return (
    <div className="border-line flex flex-col items-start gap-6 border-t pt-10 sm:flex-row sm:items-center sm:justify-between sm:pt-12">
      <h2
        className="font-heading leading-heading tracking-heading font-bold text-white"
        style={{ fontSize: "clamp(28px, 4vw, 39px)" }}
      >
        {t("aboutCTA.title")}
        <span className="text-lime">.</span>
      </h2>

      <Btn variant="lime" to="/products" icon={<ArrowRight size={16} />}>
        {t("aboutCTA.cta")}
      </Btn>
    </div>
  );
};

export default AboutCTA;
