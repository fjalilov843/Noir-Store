import ProductCard from "../ui/ProductCard";
import { useFilteredProducts } from "../../hooks/useFilteredProducts";
import Eyebrow from "../ui/Eyebrow";
import Btn from "../ui/Btn";
import { useSearchParams } from "react-router-dom";
import LoadingState from "../ui/LoadingState";
import ErrorState from "../ui/ErrorState";
import EmptyState from "../ui/EmptyState";

const ProductList = () => {
  const {
    data: products,
    isError,
    isPending,
    error,
    refetch,
  } = useFilteredProducts();

  const [, setSearchParams] = useSearchParams();

  const clearFilters = () => setSearchParams({});

  if (isPending) return <LoadingState />;

  if (isError) return <ErrorState error={error} onRetry={refetch} />;

  if (!products || products.length === 0)
    return (
      <EmptyState
        text="Try another search or clear your filters."
        title="No objects match"
        eyebrow="nothing found"
        onClear={clearFilters}
      />
    );

  return (
    <div className="noir-container">
      <div className="grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((el) => (
          <ProductCard key={el.id} product={el} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
