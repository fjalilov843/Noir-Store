import ProductCard from "../ui/ProductCard";
import { useFilteredProducts } from "../../hooks/useFilteredProducts";
import Btn from "../ui/Btn";
import { useSearchParams } from "react-router-dom";
import LoadingState from "../ui/LoadingState";
import ErrorState from "../ui/ErrorState";
import EmptyState from "../ui/EmptyState";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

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

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  const totalPage = Math.ceil((products?.length ?? 0) / productsPerPage);
  const safeCurrentPage = Math.min(currentPage, totalPage);
  const startIndex = (safeCurrentPage - 1) * productsPerPage;
  const visibleProducts =
    products?.slice(startIndex, startIndex + productsPerPage) ?? [];

  const showingFrom = startIndex + 1;
  const showingTo = Math.min(
    startIndex + visibleProducts.length,
    products?.length ?? 0,
  );

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPage) return;
    setCurrentPage(page);
  };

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
      <p className="text-muted text-md mt-7">
        {t("productList.showing")}{" "}
        <span className="font-medium text-white">
          {showingFrom}-{showingTo}
        </span>{" "}
        {t("productList.of")}{" "}
        <span className="font-medium text-white">{products.length}</span>{" "}
        {t("productList.products")}
      </p>

      <div className="mt-7 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleProducts.map((el) => (
          <ProductCard key={el.id} product={el} />
        ))}
      </div>

      {totalPage > 1 && (
        <div className="border-line mt-12 flex flex-col items-center justify-between gap-5 border-t py-7 sm:flex-row">
          <p className="text-muted text-md">
            {t("productList.page")}{" "}
            <span className="font-medium text-white">{safeCurrentPage}</span>{" "}
            {t("productList.of")}{" "}
            <span className="font-medium text-white">{totalPage}</span>
          </p>

          <div className="flex items-center gap-2">
            <Btn
              type="button"
              variant="secondary"
              onClick={() => goToPage(safeCurrentPage - 1)}
              disabled={safeCurrentPage === 1}
              className="h-10 px-3 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft size={16} />
              <span className="hidden sm:block">
                {t("productList.previous")}
              </span>
            </Btn>

            {Array.from({ length: totalPage }, (_, index) => index + 1).map(
              (page) => (
                <Btn
                  key={page}
                  type="button"
                  variant={safeCurrentPage === page ? "lime" : "secondary"}
                  onClick={() => goToPage(page)}
                  aria-current={safeCurrentPage === page ? "page" : undefined}
                  className="h-10 min-w-10 px-3"
                >
                  {page}
                </Btn>
              ),
            )}

            <Btn
              type="button"
              variant="secondary"
              onClick={() => goToPage(safeCurrentPage + 1)}
              disabled={safeCurrentPage === totalPage}
              className="h-10 px-3 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <span className="hidden sm:block">{t("productList.next")}</span>
              <ChevronRight size={16} />
            </Btn>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
