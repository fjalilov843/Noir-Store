import { Link } from "react-router-dom";
import type { ProductsType } from "../../types/products";
import { ArrowUpRight } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { useToast } from "../Toast";
import { useTranslation } from "react-i18next";

type ProductProps = {
  product: ProductsType;
};

const ProductCard = ({ product }: ProductProps) => {
  const { t } = useTranslation("ui");
  const { addItem } = useCart();
  const toast = useToast();

  const handleAdd = () => {
    addItem(product);
    toast.success(t("productCard.addedToCart", { name: product.name }), {
      label: t("productCard.goToCart"),
      to: "/cart",
    });
  };

  return (
    <article className="group relative flex flex-col">
      <Link to={`/products/${product.id}`} className="flex flex-col">
        <div className="bg-surface relative h-[310px] w-full overflow-hidden">
          <div className="group bg-surface relative h-[310px] w-full overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="ease-smooth h-full w-full object-cover saturate-[0.78] transition-transform duration-700 group-hover:scale-105 group-hover:saturate-100"
            />

            <span className="bg-lime text-lime-dark ease-smooth pointer-events-none absolute right-4 bottom-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <ArrowUpRight size={16} strokeWidth={1.6} />
            </span>
          </div>

          {product.tag && (
            <span className="bg-lime text-lime-dark tracking-micro absolute top-4 left-4 z-10 px-3 py-1 text-xs font-bold uppercase">
              {product.tag}
            </span>
          )}
        </div>

        <div className="mt-8 flex items-start justify-between gap-1">
          <div>
            <span className="text-muted tracking-micro text-2xs font-bold uppercase">
              {product.category}
            </span>

            <h4 className="text-lg font-bold tracking-normal text-white">
              {product.name}
            </h4>
          </div>

          <span className="text-md text-muted mt-2 font-semibold">
            ${product.price.toFixed(2)}
          </span>
        </div>
      </Link>

      <button
        type="button"
        onClick={handleAdd}
        className="text-muted hover:text-lime ease-smooth mt-2 w-fit cursor-pointer bg-transparent text-sm transition-colors duration-300"
      >
        {t("productCard.addToBag")}
      </button>
    </article>
  );
};

export default ProductCard;
