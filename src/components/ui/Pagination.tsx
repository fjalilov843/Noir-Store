import { ChevronLeft, ChevronRight } from "lucide-react";
import Btn from "./Btn";
import { useTranslation } from "react-i18next";

type PaginationProps = {
  currentPage: number;
  totalPage: number;
  totalItems: number;
  showingFrom: number;
  showingTo: number;
  onPageChange: (page: number) => void;
  namespace?: string;
};

/** Всегда до 8 элементов: номера + "…" (окно вокруг текущей страницы). */
function getPageNumbers(current: number, total: number): (number | "…")[] {
  if (total <= 8) return Array.from({ length: total }, (_, i) => i + 1);

  // Всегда показываем 1 и last, вокруг текущей — соседей,
  // чтобы всего было <= 8 ячеек (включая "…").
  const innerCount = 5; // сколько номеров показывать в середине
  let start = Math.max(2, current - Math.floor(innerCount / 2));
  let end = start + innerCount - 1;

  if (end > total - 1) {
    end = total - 1;
    start = end - innerCount + 1;
  }

  const pages: (number | "…")[] = [1];

  if (start > 2) pages.push("…");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("…");

  pages.push(total);

  return pages.slice(0, 8);
}

const Pagination = ({
  currentPage,
  totalPage,
  totalItems,
  showingFrom,
  showingTo,
  onPageChange,
  namespace = "products",
}: PaginationProps) => {
  const { t } = useTranslation(namespace);

  if (totalPage <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPage);

  return (
    <div className="border-line mt-12 flex flex-col items-center justify-between gap-5 border-t py-7 sm:flex-row">
      <p className="text-muted text-md">
        {t("productList.showing")}{" "}
        <span className="font-medium text-white">
          {showingFrom}-{showingTo}
        </span>{" "}
        {t("productList.of")}{" "}
        <span className="font-medium text-white">{totalItems}</span>{" "}
        {t("productList.products")}
      </p>

      <div className="flex items-center gap-2">
        <Btn
          type="button"
          variant="secondary"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="h-10 px-3 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft size={16} />
          <span className="hidden sm:block">{t("productList.previous")}</span>
        </Btn>

        <div className="hidden items-center gap-1.5 sm:flex">
          {pages.map((page, idx) =>
            page === "…" ? (
              <span
                key={`e-${idx}`}
                className="text-muted px-1 select-none"
                aria-hidden
              >
                …
              </span>
            ) : (
              <Btn
                key={page}
                type="button"
                variant={currentPage === page ? "lime" : "secondary"}
                onClick={() => onPageChange(page)}
                className="h-10 w-10 min-w-10 justify-center px-0"
              >
                {page}
              </Btn>
            ),
          )}
        </div>

        <span className="text-muted text-md px-2 sm:hidden">
          {currentPage} / {totalPage}
        </span>

        <Btn
          type="button"
          variant="secondary"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPage}
          className="h-10 px-3 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <span className="hidden sm:block">{t("productList.next")}</span>
          <ChevronRight size={16} />
        </Btn>
      </div>
    </div>
  );
};

export default Pagination;
