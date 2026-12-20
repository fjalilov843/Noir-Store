import { ArrowRight } from "lucide-react";
import Btn from "../ui/Btn";
import { useTranslation } from "react-i18next";

const EmptyCart = () => {
  const { t } = useTranslation("cart");
  return (
    <div className="border-line bg-surface flex flex-col items-center justify-center border-1 px-6 py-16 text-center sm:px-10 sm:py-20 lg:py-24">
      <span className="text-muted-dark text-6xl font-semibold">N.</span>
      <h2
        className="leading-heading tracking-heading mt-4 max-w-2xl text-5xl font-semibold text-white sm:mt-6"
        style={{ fontSize: "clamp(32px, 5vw, 48px)" }}
      >
        {t("emptyCart.title")}
      </h2>
      <p className="text-md text-muted mt-3 mb-6 max-w-md sm:mt-4 sm:mb-8">
        {t("emptyCart.description")}
      </p>
      <Btn variant="lime" icon={<ArrowRight />} to="/products">
        {t("emptyCart.cta")}
      </Btn>
    </div>
  );
};

export default EmptyCart;