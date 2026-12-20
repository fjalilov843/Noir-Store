import ProductCard from "../ui/ProductCard";
import { useFilteredProducts } from "../../hooks/useFilteredProducts";
import Eyebrow from "../ui/Eyebrow";
import Btn from "../ui/Btn";
import { useSearchParams } from "react-router-dom";
import LoadingState from "../ui/LoadingState";
import ErrorState from "../ui/ErrorState";
import EmptyState from "../ui/EmptyState";
import { useTranslation } from "react-i18next";

const ProductList = () => {
  const { t } = useTranslation("products");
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
        text={t("productList.emptyText")}
        title={t("productList.emptyTitle")}
        className="mb-8"
        eyebrow={t("productList.emptyEyebrow")}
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
