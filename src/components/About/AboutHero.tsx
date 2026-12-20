import { useTranslation } from "react-i18next";
import Eyebrow from "../ui/Eyebrow";

const AboutHero = () => {
  const { t } = useTranslation("about");
  return (
    <div className="border-line flex flex-col gap-4 border-b pb-10 sm:pb-12 lg:pb-16">
      <Eyebrow>{t("aboutHero.eyebrow")}</Eyebrow>

      <h1
        className="font-heading leading-heading tracking-heading font-bold text-white"
        style={{ fontSize: "clamp(48px, 7vw, 76px)" }}
      >
        {t("aboutHero.titleLine1")}
        <span className="text-lime">.</span>
      </h1>

      <p className="text-muted max-w-xl text-lg">
        {t("aboutHero.description")}
      </p>
    </div>
  );
};

export default AboutHero;
