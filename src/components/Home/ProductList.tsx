import { ArrowRight } from "lucide-react";
import { useProducts } from "../../hooks/useProducts";
import Btn from "../ui/Btn";
import ProductCard from "../ui/ProductCard";
import LoadingState from "../ui/LoadingState";
import ErrorState from "../ui/ErrorState";
import EmptyState from "../ui/EmptyState";
import { useTranslation } from "react-i18next";

const ProductList = () => {
  const { t } = useTranslation("home");
  const { data: products, isError, refetch, isPending, error } = useProducts();

  if (isPending) return <LoadingState text={t("productList.loading")} />;
  if (isError) return <ErrorState error={error} onRetry={refetch} />;
  if (!products || products.length === 0)
    return (
      <EmptyState
        eyebrow={t("productList.emptyEyebrow")}
        title={t("productList.emptyTitle")}
      />
    );

  return (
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
          {t("productList.viewAll")}
        </Btn>
      </div>
    </>
  );
};

export default ProductList;
