import { ArrowRight, Trash } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import Eyebrow from "../ui/Eyebrow";
import Btn from "../ui/Btn";
import { useTranslation } from "react-i18next";

const ProductList = () => {
  const { t } = useTranslation("cart");
  const { items, decrease, increase, removeItem, totalPrice } = useCart();
  return (
    <div className="grid grid-cols-1 items-start gap-10 sm:gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
      <div className="flex flex-col gap-0">
        {items.map((el) => (
          <div
            key={el.product.id}
            className="border-line relative flex items-start justify-between gap-4 border-b py-6 sm:gap-6 sm:py-8"
          >
            <div className="flex min-w-0 items-start gap-4 sm:gap-6">
              <img
                src={el.product.image}
                className="h-[clamp(80px,10vw,120px)] w-[clamp(80px,10vw,120px)] shrink-0 object-cover"
                alt={el.product.name}
              />
              <div className="flex min-w-0 flex-col gap-2">
                <Eyebrow>{el.product.category}</Eyebrow>
                <h4 className="truncate text-xl font-bold text-white">
                  {el.product.name}
                </h4>
                <span className="text-muted-light text-lg font-semibold">
                  ${el.product.price}
                </span>
                <div className="border-line flex w-fit items-center gap-4 border px-3 py-1.5">
                  <button
                    onClick={() => decrease(el.product.id)}
                    className="text-muted ease-smooth hover:text-lime focus-visible:text-lime cursor-pointer text-center text-3xl transition-colors duration-200 focus-visible:outline-none"
                  >
                    -
                  </button>
                  <span className="min-w-6 text-center text-xl text-white">
                    {el.quantity}
                  </span>
                  <button
                    onClick={() => increase(el.product.id)}
                    className="text-muted ease-smooth hover:text-lime focus-visible:text-lime cursor-pointer text-center text-3xl transition-colors duration-200 focus-visible:outline-none"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <span className="shrink-0 text-lg font-semibold text-white">
              ${el.quantity * el.product.price}
            </span>

            <button
              onClick={() => removeItem(el.product.id)}
              className="text-muted-light ease-smooth hover:text-danger focus-visible:text-danger absolute right-0 bottom-6 cursor-pointer transition-colors duration-200 focus-visible:outline-none sm:bottom-8"
              aria-label={t("productList.removeItem", {
                name: el.product.name,
              })}
            >
              <Trash size={18} />
            </button>
          </div>
        ))}
      </div>

      <div className="bg-surface-hover w-full max-w-full px-6 py-6 sm:px-8 sm:py-8 lg:max-w-[380px] lg:justify-self-end">
        <Eyebrow>{t("productList.summary.eyebrow")}</Eyebrow>

        <div className="border-line mt-6 flex items-center justify-between gap-4 border-b py-4">
          <span className="text-md text-muted">
            {t("productList.summary.subtotal")}
          </span>
          <span className="text-md font-bold text-white">${totalPrice}</span>
        </div>
        <div className="border-line flex items-center justify-between gap-4 border-b py-4">
          <span className="text-md text-muted">
            {t("productList.summary.shipping")}
          </span>
          <span className="text-md text-muted">
            {t("productList.summary.shippingNote")}
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <h5 className="text-xl text-white">
            {t("productList.summary.total")}
          </h5>
          <span className="text-3xl font-bold text-white">${totalPrice}</span>
        </div>

        <Btn
          variant="lime"
          className="mt-6 w-full"
          to="/checkout"
          icon={<ArrowRight />}
        >
          {t("productList.summary.checkout")}
        </Btn>

        <p className="text-muted mt-4 text-sm">
          {t("productList.summary.taxesNote")}
        </p>
      </div>
    </div>
  );
};

export default ProductList;
