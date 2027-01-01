import { useEffect, useMemo, useState } from "react";

type UsePaginationOptions<T> = {
  items: T[] | undefined;
  perPage: number;
};

export function usePagination<T>({ items, perPage }: UsePaginationOptions<T>) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalItems = items?.length ?? 0;
  const totalPage = Math.max(1, Math.ceil(totalItems / perPage));
  const safeCurrentPage = Math.min(currentPage, totalPage);
  const startIndex = (safeCurrentPage - 1) * perPage;

  const visibleItems = useMemo(
    () => items?.slice(startIndex, startIndex + perPage) ?? [],
    [items, startIndex, perPage],
  );

  const showingFrom = totalItems === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(startIndex + visibleItems.length, totalItems);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPage) return;
    setCurrentPage(page);
  };

  useEffect(() => {
    if (currentPage > totalPage) setCurrentPage(totalPage);
  }, [currentPage, totalPage]);

  return {
    currentPage: safeCurrentPage,
    totalPage,
    totalItems,
    visibleItems,
    showingFrom,
    showingTo,
    goToPage,
  };
}
