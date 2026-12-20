import { Link } from "react-router-dom";
import Eyebrow from "../ui/Eyebrow";
import { MoveUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const DiscoverCollection = () => {
  const { t } = useTranslation("home");
  return (
    <section className="bg-panel-light grid grid-cols-1 items-stretch gap-0 lg:grid-cols-[1.2fr_1fr]">
      <img
        src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1000&q=85"
        alt={t("discoverCollection.imageAlt")}
        loading="lazy"
        className="bg-surface h-full min-h-[320px] w-full object-cover lg:min-h-[560px]"
      />

      <div className="flex flex-col justify-center gap-5 px-6 py-12 sm:px-10 lg:px-12 xl:px-20">
        <Eyebrow>{t("discoverCollection.eyebrow")}</Eyebrow>

        <h3 className="text-[clamp(40px,6vw,72px)] leading-[1.05] font-bold tracking-tight text-white">
          {t("discoverCollection.titleLine1")}{" "}
          <span className="text-lime">
            {t("discoverCollection.titleLine2")}
          </span>
        </h3>

        <p className="text-muted text-md max-w-[420px] leading-relaxed">
          {t("discoverCollection.description")}
        </p>

        <Link
          to="/products"
          className="text-lime hover:text-lime-hover ease-smooth flex w-fit cursor-pointer items-center gap-2 text-sm transition-colors duration-300"
        >
          {t("discoverCollection.cta")}
          <MoveUpRight size={16} strokeWidth={1.6} />
        </Link>
      </div>
    </section>
  );
};

export default DiscoverCollection;
