import { Link } from "react-router-dom";
import type { ProductsType } from "../types/products";

type ProductProps = {
  product: ProductsType;
};

const ProductCard = ({ product }: ProductProps) => {
  return (
    <article className="group relative flex flex-col">
      <Link to={`/products/${product.id}`} className="flex flex-col">
        <div className="bg-surface relative h-[310px] w-full overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="ease-smooth h-full w-full object-cover saturate-[0.78] transition-transform duration-700 group-hover:scale-105 group-hover:saturate-100"
          />

          {product.tag && (
            <span className="bg-lime text-lime-dark tracking-micro absolute top-4 left-4 z-10 px-3 py-1 text-xs font-bold uppercase">
              {product.tag}
            </span>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-1">
          <span className="text-muted tracking-micro text-2xs font-bold uppercase">
            {product.category}
          </span>

          <h4 className="text-lg font-semibold tracking-normal text-white">
            {product.name}
          </h4>
        </div>
      </Link>

      <button
        type="button"
        className="text-muted hover:text-lime ease-smooth mt-2 w-fit cursor-pointer bg-transparent text-sm transition-colors duration-300"
      >
        + Add to bag
      </button>
    </article>
  );
};

export default ProductCard;
