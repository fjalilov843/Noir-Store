import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useProduct } from "../hooks/useProducts";
import { useCart } from "../hooks/useCart";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Eyebrow from "../components/ui/Eyebrow";
import LabelRadiusLime from "../components/ui/LabelRadiusLime";
import Btn from "../components/ui/Btn";
import EmptyState from "../components/ui/EmptyState";
import ErrorState from "../components/ui/ErrorState";
import LoadingState from "../components/ui/LoadingState";
import { useToast } from "../hooks/useToast";
import Accordion from "../components/ui/Accordion";
import { useTranslation } from "react-i18next";

const ProductDetails = () => {
  const { t } = useTranslation("productDetails");
  const { id } = useParams();
  const productId = Number(id);

  const { addItem } = useCart();
  const toast = useToast();
  const [isSelected, setIsSelected] = useState(false);

  const {
    data: product,
    isError,
    refetch,
    isPending,
    error,
  } = useProduct(productId);

  useEffect(() => {
    setIsSelected(false);
  }, [productId]);

  useEffect(() => {
    if (!isSelected) return;
    const timer = window.setTimeout(() => setIsSelected(false), 2000);
    return () => window.clearTimeout(timer);
  }, [isSelected]);

  const handleAddProduct = () => {
    if (!product) return;
    addItem(product);
    setIsSelected(true);
    toast.success(t("productDetails.addedToBag", { name: product.name }), {
      to: "/cart",
      label: t("productDetails.goToCart"),
    });
  };

  const items = product
    ? [
        {
          id: 1,
          title: t("productDetails.accordion.materialsTitle"),
          content: product.details ?? t("productDetails.accordion.noDetails"),
        },
        {
          id: 2,
          title: t("productDetails.accordion.shippingTitle"),
          content: product.shipping ?? t("productDetails.accordion.noShipping"),
        },
      ]
    : [];

  return (
    <section className="bg-panel-dark py-16 sm:py-20 lg:py-24">
      <div className="noir-container">
        <Link
          to="/products"
          className="text-muted hover:text-lime ease-smooth text-md flex w-fit cursor-pointer items-center gap-2 transition-colors duration-300"
        >
          <ArrowLeft size={16} strokeWidth={1.6} /> {t("productDetails.back")}
        </Link>

        {isPending ? (
          <LoadingState text={t("productDetails.loading")} />
        ) : isError ? (
          <ErrorState error={error} onRetry={refetch} />
        ) : !product ? (
          <EmptyState
            eyebrow={t("productDetails.emptyEyebrow")}
            title={t("productDetails.emptyTitle")}
          />
        ) : (
          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <img
              src={product.image}
              alt={product.name}
              className="bg-surface h-[504px] w-full object-cover sm:h-[672px]"
            />

            <div className="px-0 py-0">
              <div className="border-line mb-8 border-b pb-8">
                <Eyebrow>
                  {product.category} /{" "}
                  {t("productDetails.number", { id: product.id })}
                </Eyebrow>

                <h3 className="mt-4 text-[clamp(40px,6vw,72px)] leading-[1.05] font-bold tracking-tight text-white">
                  {product.name}
                </h3>

                <span className="text-lime mt-4 block text-2xl">
                  ${Number(product.price).toFixed(2)}
                </span>

                <p className="text-muted mt-4 max-w-[480px] text-xl leading-relaxed">
                  {product.description}
                </p>
              </div>

              <LabelRadiusLime size="2xs" color="muted">
                {t("productDetails.availability")}
              </LabelRadiusLime>

              <Btn
                icon={
                  isSelected ? (
                    <Check size={16} strokeWidth={1.8} />
                  ) : (
                    <ArrowRight size={16} strokeWidth={1.6} />
                  )
                }
                className={`mt-6 w-full ${
                  isSelected ? "pointer-events-none opacity-70" : ""
                }`}
                variant="lime"
                onClick={handleAddProduct}
              >
                {isSelected
                  ? t("productDetails.addedToBagBtn")
                  : t("productDetails.addToBag")}
              </Btn>

              <Accordion items={items} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductDetails;
