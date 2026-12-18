import { ArrowRight, Loader } from "lucide-react";
import { useProducts } from "../../hooks/useProducts";
import Btn from "../ui/Btn";
import ProductCard from "../ui/ProductCard";

const ProductList = () => {
  const { data: products, isError, isPending, error } = useProducts();
  return (
    <div className="noir-container">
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
    </div>
  );
};

export default ProductList;
