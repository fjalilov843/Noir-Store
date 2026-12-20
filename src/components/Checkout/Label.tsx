import { NavLink } from "react-router-dom";
import Eyebrow from "../ui/Eyebrow";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";

const Label = () => {
  const { t } = useTranslation("checkout");
  return (
    <div className="border-line flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:pb-8">
      <div className="min-w-0">
        <Eyebrow>{t("label.eyebrow")}</Eyebrow>
        <h2
          className="font-heading leading-heading tracking-heading mt-2 text-8xl font-bold text-white sm:mt-3"
          style={{ fontSize: "clamp(48px, 7vw, 60px)" }}
        >
          {t("label.title")}
          <span className="text-lime">.</span>
        </h2>
      </div>
      <NavLink
        className="text-muted ease-smooth hover:text-lime focus-visible:text-lime flex w-fit cursor-pointer items-center gap-2 text-base text-lg transition-colors duration-200 focus-visible:outline-none"
        to={"/products"}
      >
        <ArrowLeft size={16} />
        {t("label.backToBag")}
      </NavLink>
    </div>
  );
};

export default Label;
