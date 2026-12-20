import Eyebrow from "../ui/Eyebrow";
import { useTranslation } from "react-i18next";

const valueKeys = [
  { titleKey: "values.materials.title", textKey: "values.materials.text" },
  { titleKey: "values.lasting.title", textKey: "values.lasting.text" },
  { titleKey: "values.used.title", textKey: "values.used.text" },
];

const AboutValues = () => {
  const { t } = useTranslation("about");
  return (
    <div className="border-line flex flex-col gap-8 border-t pt-10 sm:pt-12">
      <Eyebrow>{t("aboutValues.eyebrow")}</Eyebrow>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-10">
        {valueKeys.map((v) => (
          <div key={v.titleKey} className="flex flex-col gap-2">
            <span className="font-heading tracking-heading text-xl font-semibold text-white">
              {t(`aboutValues.${v.titleKey}`)}
            </span>
            <p className="text-md text-muted leading-relaxed">
              {t(`aboutValues.${v.textKey}`)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutValues;
