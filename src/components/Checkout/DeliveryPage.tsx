import { useRef, useState } from "react";
import Eyebrow from "../ui/Eyebrow";
import Field from "./Field";
import { useCart } from "../../hooks/useCart";
import Btn from "../ui/Btn";
import { ArrowRight } from "lucide-react";
import Dialog from "./Dialog";
import { useTranslation } from "react-i18next";

type DeliveryPageProps = {
  openDialog: () => void;
};

const DeliveryPage = ({ openDialog }: DeliveryPageProps) => {
  const { t } = useTranslation("checkout");
  const [isPayment, setIsPayment] = useState("card");

  const handlePlaceOrder = () => {
    clear();
    openDialog();
  };
  const { items, totalPrice, clear } = useCart();

  return (
    <div className="flex flex-col justify-between gap-10 py-16 sm:gap-12 sm:py-20 lg:flex-row lg:items-start lg:gap-16 lg:py-24">
      <div className="flex w-full flex-col gap-10">
        <div className="border-line border-b pb-10">
          <Eyebrow>{t("deliveryPage.contactEyebrow")}</Eyebrow>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              type="text"
              placeholder={t("deliveryPage.fullNamePlaceholder")}
              label={t("deliveryPage.fullNameLabel")}
              className="sm:col-span-2"
            />
            <Field
              type="email"
              placeholder={t("deliveryPage.emailPlaceholder")}
              label={t("deliveryPage.emailLabel")}
            />
            <Field
              type="phone"
              label={t("deliveryPage.phoneLabel")}
              placeholder={t("deliveryPage.phonePlaceholder")}
            />
          </div>
        </div>

        <div className="border-line border-b py-10">
          <Eyebrow>{t("deliveryPage.shippingEyebrow")}</Eyebrow>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field
              type="city"
              label={t("deliveryPage.cityLabel")}
              placeholder={t("deliveryPage.cityPlaceholder")}
            />
            <Field
              type="address"
              label={t("deliveryPage.addressLabel")}
              placeholder={t("deliveryPage.addressPlaceholder")}
            />
            <Field
              type="zip"
              label={t("deliveryPage.zipLabel")}
              placeholder={t("deliveryPage.zipPlaceholder")}
              className="sm:col-span-2"
            />
            <Field
              type="Country"
              label={t("deliveryPage.countryLabel")}
              placeholder={t("deliveryPage.countryPlaceholder")}
              className="sm:col-span-2"
            />
          </div>
        </div>

        <div>
          <Eyebrow>{t("deliveryPage.paymentEyebrow")}</Eyebrow>
          <div className="mt-6 flex flex-col gap-4">
            <label
              className={`ease-smooth flex cursor-pointer items-start gap-4 border p-4 transition-colors duration-200 sm:p-5 ${
                isPayment === "card"
                  ? "border-lime bg-surface-hover"
                  : "border-border hover:border-border-hover"
              }`}
            >
              <input
                type="radio"
                name="payment"
                checked={isPayment === "card"}
                onChange={() => setIsPayment("card")}
                className="accent-lime mt-1"
              />
              <div>
                <h4 className="mb-1 text-lg font-semibold text-white">
                  {t("deliveryPage.cardTitle")}
                </h4>
                <span className="text-muted text-base">
                  {t("deliveryPage.cardSubtitle")}
                </span>
              </div>
            </label>

            <label
              className={`ease-smooth flex cursor-pointer items-start gap-4 border p-4 transition-colors duration-200 sm:p-5 ${
                isPayment === "cash"
                  ? "border-lime bg-surface-hover"
                  : "border-border hover:border-border-hover"
              }`}
            >
              <input
                type="radio"
                name="payment"
                checked={isPayment === "cash"}
                onChange={() => setIsPayment("cash")}
                className="accent-lime mt-1"
              />
              <div>
                <h4 className="mb-1 text-lg font-semibold text-white">
                  {t("deliveryPage.cashTitle")}
                </h4>
                <span className="text-muted text-base">
                  {t("deliveryPage.cashSubtitle")}
                </span>
              </div>
            </label>
          </div>
        </div>
      </div>

      <div className="border-line bg-surface-hover mx-auto flex w-full max-w-[380px] flex-col gap-4 border px-6 py-6 sm:px-8 sm:py-8 lg:sticky lg:top-24 lg:mx-0 lg:shrink-0">
        <Eyebrow>{t("deliveryPage.summary.eyebrow")}</Eyebrow>
        {items.map((el) => (
          <div
            key={el.product.id}
            className="flex items-start justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <img
                src={el.product.image}
                alt={el.product.name}
                className="h-12 w-12 shrink-0 object-cover sm:h-14 sm:w-14"
              />
              <div className="min-w-0">
                <h4 className="mb-1 truncate text-lg font-semibold text-white">
                  {el.product.name}
                </h4>
                <p className="text-muted flex items-center gap-1 text-base">
                  <span className="text-sm">x</span>
                  {el.quantity}
                </p>
              </div>
            </div>
            <span className="shrink-0 text-lg font-semibold text-white">
              {el.product.price * el.quantity}
            </span>
          </div>
        ))}

        <div className="border-line mt-6 flex items-center justify-between gap-4 border-b py-4">
          <span className="text-md text-muted">
            {t("deliveryPage.summary.subtotal")}
          </span>
          <span className="text-md font-bold text-white">${totalPrice}</span>
        </div>
        <div className="border-line flex items-center justify-between gap-4 border-b py-4">
          <span className="text-md text-muted">
            {t("deliveryPage.summary.shipping")}
          </span>
          <span className="text-md text-muted">
            {t("deliveryPage.summary.shippingNote")}
          </span>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <h5 className="text-xl text-white">
            {t("deliveryPage.summary.total")}
          </h5>
          <span className="text-3xl font-bold text-white">${totalPrice}</span>
        </div>

        <Btn
          variant="lime"
          className="mt-6 w-full"
          icon={<ArrowRight />}
          onClick={handlePlaceOrder}
        >
          {t("deliveryPage.placeOrder")}
        </Btn>
        <p className="text-muted mt-4 text-sm">{t("deliveryPage.taxesNote")}</p>
      </div>
    </div>
  );
};

export default DeliveryPage;
