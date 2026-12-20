import { Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { useFilteredProducts } from "../../hooks/useFilteredProducts";
import { useTranslation } from "react-i18next";

const fieldBase =
  "text-text border-line ease-smooth text-md transition-colors duration-300 outline-none";

const inputClass = `${fieldBase} placeholder:text-muted w-full border-b bg-transparent py-2 pl-6 sm:w-[220px]`;

const selectClass = `${fieldBase} bg-panel hover:border-border-hover cursor-pointer border px-3 py-2`;

const categorySelect = [
  { label: "category.all", value: "all" },
  { label: "category.electronics", value: "electronics" },
  { label: "category.living", value: "living" },
  { label: "category.accessories", value: "accessories" },
];

const infoSelect = [
  { label: "sort.featured", value: "featured" },
  { label: "sort.priceAsc", value: "price-asc" },
  { label: "sort.priceDesc", value: "price-desc" },
  { label: "sort.nameAsc", value: "name-asc" },
];

const ProductTool = () => {
  const { t } = useTranslation("products");
  const { data: products, ...rest } = useFilteredProducts();

  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") ?? "all";
  const sort = searchParams.get("sort") ?? "featured";
  const search = searchParams.get("search") ?? "";

  const updateParams = (key: string, value: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      if (!value || value === "all" || value === "featured") {
        next.delete(key);
      } else {
        next.set(key, value);
      }
      return next;
    });
  };

  return (
    <div className="noir-container border-line flex flex-col items-start justify-between gap-4 border-t border-b py-6 sm:flex-row sm:items-center">
      <p className="text-md text-muted flex items-center gap-2 font-semibold uppercase">
        <SlidersHorizontal size={16} strokeWidth={1.6} />
        {t("productTool.objectsCount", { count: products?.length ?? 0 })}
      </p>

      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
        <div className="relative flex items-center">
          <Search
            size={16}
            strokeWidth={1.6}
            className="text-muted absolute left-0"
          />

          <input
            value={search}
            onChange={(e) => updateParams("search", e.target.value)}
            type="search"
            className={inputClass}
            placeholder={t("productTool.searchPlaceholder")}
          />
        </div>

        <select
          id="category"
          className={selectClass}
          value={category}
          onChange={(e) => updateParams("category", e.target.value)}
        >
          {categorySelect.map((el) => (
            <option key={el.value} value={el.value}>
              {t(el.label)}
            </option>
          ))}
        </select>

        <select
          id="sort"
          value={sort}
          onChange={(e) => updateParams("sort", e.target.value)}
          className={selectClass}
        >
          {infoSelect.map((el) => (
            <option key={el.value} value={el.value}>
              {t(el.label)}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default ProductTool;
