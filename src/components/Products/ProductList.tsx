import ProductCard from "../ui/ProductCard";
import { useFilteredProducts } from "../../hooks/useFilteredProducts";
import { useSearchParams } from "react-router-dom";
import LoadingState from "../ui/LoadingState";
import ErrorState from "../ui/ErrorState";
import EmptyState from "../ui/EmptyState";
import { useTranslation } from "react-i18next";
import Pagination from "../ui/Pagination";
import { usePagination } from "../../hooks/usePagination";
import { toAppError } from "../../utils/appError";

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

  const {
    currentPage,
    totalPage,
    totalItems,
    visibleItems: visibleProducts,
    showingFrom,
    showingTo,
    goToPage,
  } = usePagination({ items: products, perPage: 12 });

  if (isPending) return <LoadingState />;
  if (isError)
    return <ErrorState error={error} onRetry={refetch} />;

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
    <div className="w-full">
      <p className="text-muted text-md mt-7">
        {t("productList.showing")}{" "}
        <span className="font-medium text-white">
          {showingFrom}-{showingTo}
        </span>{" "}
        {t("productList.of")}{" "}
        <span className="font-medium text-white">{totalItems}</span>{" "}
        {t("productList.products")}
      </p>

      <div className="mt-7 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleProducts.map((el) => (
          <ProductCard key={el.id} product={el} />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPage={totalPage}
        totalItems={totalItems}
        showingFrom={showingFrom}
        showingTo={showingTo}
        onPageChange={goToPage}
        namespace="products"
      />
    </div>
  );
};

export default ProductList;
