import { NavLink } from "react-router-dom";
import { useCart } from "../../hooks/useCart";
import { ArrowLeft } from "lucide-react";
import Btn from "../ui/Btn";
import { useTranslation } from "react-i18next";

const CartBtns = () => {
  const { t } = useTranslation("cart");
  const { clear, items } = useCart();
  return (
    <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <NavLink
        className="text-muted ease-smooth hover:text-lime focus-visible:text-lime flex cursor-pointer items-center gap-2 text-base transition-colors duration-200 focus-visible:outline-none"
        to={"/products"}
      >
        <ArrowLeft size={16} />
        {t("cartBtns.continueShopping")}
      </NavLink>
      {items.length === 0 || !items ? null : (
        <Btn variant="danger" onClick={clear} className="w-full sm:w-auto">
          {t("cartBtns.clearAll")}
        </Btn>
      )}
    </div>
  );
};

export default CartBtns;
