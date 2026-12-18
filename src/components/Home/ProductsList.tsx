import { ArrowRight, Loader } from "lucide-react";
import { useProducts } from "../../hooks/useProducts";
import Eyebrow from "../Eyebrow";
import ProductCard from "../ProductCard";
import Btn from "../Btn";

const ProductsList = () => {
  const { data: products, isError, isPending, error } = useProducts();

  return (
    <section className="noir-container py-24 sm:py-28">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end md:gap-8">
        <div>
          <Eyebrow>THE EDIT / 001</Eyebrow>
          <h3 className="mt-2 text-[clamp(36px,8vw,60px)] leading-[1.05] tracking-tight text-white">
            Objects of desire.
          </h3>
        </div>

        <p className="text-muted text-md max-w-[360px]">
          A considered collection of essentials, selected for form, function and
          feeling.
        </p>
      </div>

      {isPending ? (
        <div className="mt-12 flex items-center justify-center gap-3 py-16">
          <p className="text-muted text-md tracking-label uppercase">
            Loading products
          </p>
          <Loader className="text-lime animate-spin" size={20} />
        </div>
      ) : isError ? (
        <div className="mt-12 py-16">
          <p className="text-danger text-md">
            {error instanceof Error ? error.message : "Failed to load products"}
          </p>
        </div>
      ) : !products || products.length === 0 ? (
        <div className="mt-12 py-16">
          <p className="text-muted text-md">No products found.</p>
        </div>
      ) : (
        <>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.slice(0, 4).map((el) => (
              <ProductCard key={el.id} product={el} />
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Btn
              variant="secondary"
              icon={<ArrowRight size={16} strokeWidth={1.6} />}
              to="/products"
            >
              View all products
            </Btn>
          </div>
        </>
      )}
    </section>
  );
};

export default ProductsList;
