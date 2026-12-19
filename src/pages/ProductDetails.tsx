import { useParams, Link } from "react-router-dom";
import { useProduct } from "../hooks/useProducts";
import { ArrowLeft, ArrowRight, Loader, Minus, Plus } from "lucide-react";
import Eyebrow from "../components/ui/Eyebrow";
import LabelRadiusLime from "../components/ui/LabelRadiusLime";
import Btn from "../components/ui/Btn";
import { useState } from "react";
import EmptyState from "../components/ui/EmptyState";
import ErrorState from "../components/ui/ErrorState";
import LoadingState from "../components/ui/LoadingState";

const ProductDetails = () => {
  const { id } = useParams();
  const productId = Number(id);

  const {
    data: product,
    isError,
    refetch,
    isPending,
    error,
  } = useProduct(productId);

  const items = product
    ? [
        { id: 1, title: "Materials & details", content: product.details },
        { id: 2, title: "Shipping & returns", content: product.shipping },
      ]
    : [];

  const [openIds, setOpenIds] = useState<number[]>([]);

  const toggleItem = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id)
        ? prev.filter((openId) => openId !== id)
        : [...prev, id],
    );
  };

  return (
    <section className="bg-panel-dark py-16 sm:py-20">
      <div className="noir-container">
        <Link
          to="/products"
          className="text-muted hover:text-lime ease-smooth text-md flex w-fit cursor-pointer items-center gap-2 transition-colors duration-300"
        >
          <ArrowLeft size={16} strokeWidth={1.6} /> Back
        </Link>

        {isPending ? (
          <LoadingState text="Loading product..." />
        ) : isError ? (
          <ErrorState
            title="We couldn't load the product. Check your connection and try again."
            error={error}
            onRetry={refetch}
          />
        ) : !product ? (
          <EmptyState eyebrow="noting found" title="No objects match" />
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
                  ${product.price.toFixed(2)}
                </span>

                <p className="text-muted mt-4 max-w-[480px] text-xl leading-relaxed">
                  {product.description}
                </p>
              </div>

              <LabelRadiusLime size="2xs" color="muted">
                AVAILABLE NOW · COMPLIMENTARY SHIPPING OVER $150
              </LabelRadiusLime>

              <Btn
                icon={<ArrowRight size={16} strokeWidth={1.6} />}
                className="mt-6 w-full"
                variant="lime"
              >
                Add to bag
              </Btn>

              <div className="mt-10 flex flex-col">
                <div className="mt-10 flex flex-col">
                  {items.map((el, index) => {
                    const isOpen = openIds.includes(el.id);
                    const isLast = index === items.length - 1;

                    return (
                      <div
                        key={el.id}
                        className={`border-line border-t ${isLast ? "border-b" : ""}`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(el.id)}
                          aria-expanded={isOpen}
                          className="text-text-light hover:text-lime ease-smooth text-md flex w-full cursor-pointer items-center justify-between py-4 text-left transition-colors duration-300"
                        >
                          <span className="flex items-center gap-4">
                            <span className="text-muted text-sm">
                              {String(el.id).padStart(2, "0")}
                            </span>
                            {el.title}
                          </span>

                          <span
                            className={`ease-smooth transition-transform duration-300 ${
                              isOpen ? "rotate-180" : "rotate-0"
                            }`}
                          >
                            {isOpen ? (
                              <Minus size={16} strokeWidth={1.6} />
                            ) : (
                              <Plus size={16} strokeWidth={1.6} />
                            )}
                          </span>
                        </button>

                        <div
                          className={`ease-smooth grid transition-all duration-300 ${
                            isOpen
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="text-muted text-md pb-4 leading-relaxed">
                              {el.content}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductDetails;
