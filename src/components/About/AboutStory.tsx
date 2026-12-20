import Eyebrow from "../ui/Eyebrow";
import { useTranslation } from "react-i18next";

const FOUNDED_YEAR = 2018;
const YEARS_IN_BUSINESS = new Date().getFullYear() - FOUNDED_YEAR;

const metricKeys = [
  { value: "120+", labelKey: "metrics.pieces" },
  { value: "12", labelKey: "metrics.makers" },
  { value: `${YEARS_IN_BUSINESS} yrs`, labelKey: "metrics.years" },
  { value: "1", labelKey: "metrics.person" },
];

const AboutStory = () => {
  const { t } = useTranslation("about");

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="flex flex-col gap-6">
        <Eyebrow>{t("aboutStory.eyebrow")}</Eyebrow>

        <p className="text-text-light text-lg leading-relaxed">
          {t("aboutStory.paragraph1")}
        </p>

        <p className="text-md text-muted leading-relaxed">
          {t("aboutStory.paragraph2")}
        </p>

        <p className="text-md text-muted leading-relaxed">
          {t("aboutStory.paragraph3", { years: YEARS_IN_BUSINESS })}
        </p>
      </div>

      <div className="border-line grid grid-cols-2 gap-6 border-l pl-6 sm:gap-8 sm:pl-10">
        {metricKeys.map((m) => (
          <div key={m.labelKey} className="flex flex-col gap-1">
            <span className="font-heading tracking-heading text-3xl font-bold text-white">
              {m.value}
            </span>
            <span className="tracking-label text-muted text-sm uppercase">
              {t(`aboutStory.${m.labelKey}`)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutStory;
