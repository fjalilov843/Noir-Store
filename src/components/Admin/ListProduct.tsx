import { useTranslation } from "react-i18next";
import { useFilteredProducts } from "../../hooks/useFilteredProducts";
import { useSearchParams } from "react-router-dom";
import EmptyState from "../ui/EmptyState";
import LoadingState from "../ui/LoadingState";
import ErrorState from "../ui/ErrorState";
import { Check, Edit, Trash, X } from "lucide-react";
import Pagination from "../ui/Pagination";
import { usePagination } from "../../hooks/usePagination";
import { useProductsCrud } from "../../hooks/useProductCrud";
import ConfirmDialog from "./ConfirmDialog";
import { toFormValues } from "../../schema/productSchema";
import ProductForm from "./Form";
import { useEffect, useRef, useState } from "react";

type Feedback = { kind: "success" | "error"; key: string } | null;

const ListProduct = () => {
  const { t } = useTranslation("admin");
  const { t: tCommon } = useTranslation("products");

  const head = [
    t("list.product"),
    t("list.category"),
    t("list.price"),
    t("list.actions"),
  ];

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
  } = usePagination({ items: products, perPage: 10 });

  const crud = useProductsCrud();

  const [feedback, setFeedback] = useState<Feedback>(null);
  const feedbackTimer = useRef<number | null>(null);

  const showFeedback = (kind: "success" | "error", key: string) => {
    if (feedbackTimer.current) window.clearTimeout(feedbackTimer.current);
    setFeedback({ kind, key });
    feedbackTimer.current = window.setTimeout(() => setFeedback(null), 30000);
  };

  const closeFeedback = () => {
    if (feedbackTimer.current) window.clearTimeout(feedbackTimer.current);
    setFeedback(null);
  };

  useEffect(() => {
    return () => {
      if (feedbackTimer.current) window.clearTimeout(feedbackTimer.current);
    };
  }, []);

  if (isPending) return <LoadingState />;
  if (isError) return <ErrorState error={error} onRetry={refetch} />;

  if (!products || products.length === 0)
    return (
      <EmptyState
        text={tCommon("productList.emptyText")}
        title={tCommon("productList.emptyTitle")}
        className="mb-8"
        eyebrow={tCommon("productList.emptyEyebrow")}
        onClear={clearFilters}
      />
    );

  return (
    <div className="w-full">
      {/* HEAD */}
      <div className="border-border text-muted grid grid-cols-[2.2fr_1fr_0.7fr_0.6fr] items-center gap-[clamp(8px,1.6vw,24px)] border-b py-[clamp(10px,1.4vw,16px)]">
        {head.map((el) => (
          <span
            key={el}
            className="tracking-micro text-micro sm:text-2xs font-sans text-xs font-semibold uppercase"
          >
            {el}
          </span>
        ))}
      </div>

      {feedback && (
        <div
          role="status"
          className={`my-[clamp(10px,1.4vw,16px)] flex items-center justify-between gap-4 border px-4 py-3 sm:px-5 ${
            feedback.kind === "success"
              ? "border-lime/40 bg-lime/10 text-lime"
              : "border-danger/40 bg-danger/10 text-danger"
          }`}
        >
          <div className="flex items-center gap-3">
            {feedback.kind === "success" ? (
              <Check size={16} strokeWidth={1.8} />
            ) : (
              <X size={16} strokeWidth={1.8} />
            )}
            <p className="text-md font-sans tracking-normal">
              {t(feedback.key, { defaultValue: feedback.key })}
            </p>
          </div>

          <button
            type="button"
            onClick={closeFeedback}
            aria-label={t("list.close", { defaultValue: "Close" })}
            className="ease-smooth cursor-pointer opacity-70 transition-opacity duration-300 hover:opacity-100"
          >
            <X size={16} strokeWidth={1.8} />
          </button>
        </div>
      )}

      {/* ROWS */}
      <div className="flex flex-col">
        {visibleProducts.map((el) => (
          <div
            key={el.id}
            className="border-border grid grid-cols-[2.2fr_1fr_0.7fr_0.6fr] items-center gap-[clamp(8px,1.6vw,24px)] border-b px-[clamp(4px,1vw,12px)] py-[clamp(10px,1.4vw,15px)]"
          >
            {/* PRODUCT */}
            <div className="flex min-w-0 items-center gap-[clamp(8px,1.2vw,14px)]">
              <img
                src={el.image}
                alt={el.name}
                className="h-[clamp(40px,4vw,54px)] w-[clamp(40px,4vw,54px)] shrink-0 object-cover"
              />
              <div className="min-w-0">
                <h4 className="text-base font-bold break-words text-white">
                  {el.name}
                </h4>
                <span className="text-muted text-sm">
                  NO. {String(el.id).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* CATEGORY */}
            <span className="text-muted-light text-md truncate">
              {el.category}
            </span>

            {/* PRICE */}
            <span className="text-md font-bold text-white">
              ${el.price.toFixed(2)}
            </span>

            {/* ACTIONS */}
            <div className="flex items-center justify-start gap-[clamp(6px,0.8vw,10px)]">
              <button
                onClick={() => crud.openEdit(el)}
                type="button"
                aria-label={t("list.edit", { defaultValue: "Edit product" })}
                className="border-border-light text-muted ease-smooth hover:border-lime hover:text-lime focus-visible:outline-lime inline-flex h-8 w-8 cursor-pointer items-center justify-center border bg-transparent transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-9 sm:w-9"
              >
                <Edit className="size-3.5" strokeWidth={1.6} />
              </button>

              <button
                onClick={() => crud.openDelete(el)}
                type="button"
                aria-label={t("list.delete", {
                  defaultValue: "Delete product",
                })}
                className="border-border-light text-muted ease-smooth hover:border-danger hover:text-danger focus-visible:outline-danger inline-flex h-8 w-8 cursor-pointer items-center justify-center border bg-transparent transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:h-9 sm:w-9"
              >
                <Trash className="size-3.5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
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
      {crud.formTarget && (
        <ProductForm
          initialValues={
            crud.formTarget === "add"
              ? undefined
              : toFormValues(crud.formTarget)
          }
          onClose={crud.closeForm}
          onSubmit={(values) => {
            crud.submitForm(values);
            showFeedback(
              "success",
              crud.formTarget === "add" ? "notify.added" : "notify.updated",
            );
          }}
          isPending={crud.isFormPending}
          serverError={crud.formError}
        />
      )}

      {crud.deleteTarget && (
        <ConfirmDialog
          onConfirm={() => {
            crud.confirmDelete();
            showFeedback("success", "notify.deleted");
          }}
          error={crud.deleteError?.key}
          onCancel={crud.closeDelete}
          cancelLabel={t("delete.cancel")}
          isPending={crud.isDeletePending}
          confirmLabel={t("delete.confirm")}
        >
          {t("delete.info")}
        </ConfirmDialog>
      )}
    </div>
  );
};

export default ListProduct;
