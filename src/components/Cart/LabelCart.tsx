import { useTranslation } from "react-i18next";
import { useCart } from "../../hooks/useCart";
import Eyebrow from "../ui/Eyebrow";

const LabelCart = () => {
  const { t } = useTranslation("cart");
  const { items } = useCart();

  return (
    <div className="border-line flex flex-col gap-4 border-b pb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:pb-12">
      <div className="min-w-0">
        <Eyebrow>{t("labelCart.eyebrow")}</Eyebrow>
        <h2
          className="font-heading leading-heading tracking-heading mt-2 text-8xl font-bold text-white sm:mt-3"
          style={{ fontSize: "clamp(48px, 7vw, 60px)" }}
        >
          {t("labelCart.title")}
          <span className="text-lime">.</span>
        </h2>
      </div>
      <Eyebrow>{t("labelCart.lineItems", { count: items.length })}</Eyebrow>
    </div>
  );
};

export default LabelCart;
