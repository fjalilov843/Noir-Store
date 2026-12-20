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

const ProductDetails = () => {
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
    const t = window.setTimeout(() => setIsSelected(false), 2000);
    return () => window.clearTimeout(t);
  }, [isSelected]);

  const handleAddProduct = () => {
    if (!product) return;
    addItem(product);
    setIsSelected(true);
    toast.success(`Added to bag: ${product.name}`, {
      to: "/cart",
      label: "Go to cart",
    });
  };

  const items = product
    ? [
        {
          id: 1,
          title: "Materials & details",
          content: product.details ?? "No details provided.",
        },
        {
          id: 2,
          title: "Shipping & returns",
          content: product.shipping ?? "Shipping information not available.",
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
          <ArrowLeft size={16} strokeWidth={1.6} /> Back
        </Link>

        {isPending ? (
          <LoadingState text="Loading product" />
        ) : isError ? (
          <ErrorState error={error} onRetry={refetch} />
        ) : !product ? (
          <EmptyState eyebrow="NOTHING FOUND" title="No objects match" />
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
                  {product.category} / No. {product.id}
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
                AVAILABLE NOW · COMPLIMENTARY SHIPPING OVER $150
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
                {isSelected ? "Added to bag" : "Add to bag"}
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
