import { ArrowRight } from "lucide-react";
import Eyebrow from "../ui/Eyebrow";
import Btn from "../ui/Btn";
import { useTranslation } from "react-i18next";

const FooterHome = () => {
  const { t } = useTranslation("home");
  return (
    <section className="noir-container flex flex-col items-center justify-center py-20 text-center sm:py-28">
      <Eyebrow>{t("footerHome.eyebrow")}</Eyebrow>

      <h2 className="tracking-display mt-6 max-w-[900px] text-[clamp(44px,12vw,100px)] leading-[0.95] font-bold text-white">
        {t("footerHome.titleLine1")} <br />
        <span className="text-lime">{t("footerHome.titleLine2")}</span>
      </h2>

      <p className="text-muted mt-6 max-w-[420px] text-[clamp(14px,2.2vw,18px)] leading-relaxed">
        {t("footerHome.description")}
      </p>

      <div className="mt-8">
        <Btn
          to="/products"
          variant="lime"
          icon={<ArrowRight size={16} strokeWidth={1.6} />}
        >
          {t("footerHome.cta")}
        </Btn>
      </div>
    </section>
  );
};

export default FooterHome;