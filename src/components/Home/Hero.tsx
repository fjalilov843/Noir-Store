import { ArrowRight, MoveDownRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import Btn from "../ui/Btn";
import LabelRadiusLime from "../ui/LabelRadiusLime";

const Hero = () => {
  const { t } = useTranslation("home");

  const bgGradient = `linear-gradient(
              90deg,
              var(--hero-overlay-1) 0%,
              var(--hero-overlay-2) 48%,
              var(--hero-overlay-3) 100%
            ),
            linear-gradient(0deg, var(--hero-overlay-bottom), transparent 50%),
            url("https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=2000&q=90")
              center 52% / cover`;

  return (
    <section className="relative min-h-[70vh] w-full overflow-hidden sm:min-h-[80vh]">
      {/* BACKGROUND */}
      <div
        className="absolute inset-0"
        style={{
          background: bgGradient,
        }}
      />

      {/* CONTENT */}
      <div className="noir-container relative z-10 flex min-h-[70vh] flex-col pt-6 pb-5 sm:min-h-[80vh] sm:pt-10 sm:pb-8">
        {/* TOP */}
        <div className="flex items-start justify-between gap-4 sm:items-center">
          <LabelRadiusLime size="xs" color="text-light">
            {t("hero.eyebrow")}
          </LabelRadiusLime>

          <p className="text-muted tracking-label hidden uppercase sm:block">
            <span className="text-base">{t("hero.est")}</span>
          </p>
        </div>

        {/* CENTER */}
        <div className="flex flex-1 flex-col justify-center gap-8 py-8 sm:gap-10 sm:py-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-[720px]">
            <h1 className="font-heading tracking-display sm:text-display-xl mt-8 text-8xl leading-tight text-white sm:mt-[100px]">
              {t("hero.titleLine1")} <br />
              <span className="text-lime">{t("hero.titleLine2")}</span>
            </h1>

            <p className="text-text-light mt-6 max-w-[360px] text-xl leading-relaxed sm:mt-8">
              {t("hero.description")}
            </p>
          </div>

          <Btn
            variant="lime"
            to="/products"
            icon={<ArrowRight size={18} strokeWidth={1.8} />}
          >
            {t("hero.cta")}
          </Btn>
        </div>

        {/* BOTTOM */}
        <div className="border-border-hover text-text-light tracking-label flex items-center justify-between border-t pt-5 uppercase">
          <p className="text-base">{t("hero.slide")}</p>

          <p className="flex items-center gap-2 text-base">
            {t("hero.scroll")}
            <MoveDownRight size={16} strokeWidth={1.5} />
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
