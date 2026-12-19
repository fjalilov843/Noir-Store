import { useSearchParams } from "react-router-dom";
import { useProducts } from "./useProducts";

export const useFilteredProducts = () => {
  const { data: products, ...rest } = useProducts();

  const [searchParams] = useSearchParams();

  const category = searchParams.get("category") ?? "all";
  const sort = searchParams.get("sort") ?? "featured";
  const search = searchParams.get("search")?.toLocaleLowerCase().trim() ?? "";

  let filtered = products ?? [];

  if (search) {
    filtered = filtered.filter(
      (el) =>
        el.name.toLocaleLowerCase().trim().includes(search) ||
        el.description.toLocaleLowerCase().trim().includes(search),
    );
  }

  if (category !== "all") {
    filtered = filtered.filter(
      (el) =>
        el.category.toLocaleLowerCase().trim() === category.toLocaleLowerCase(),
    );
  }

  if (sort === "price-asc") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  } else if (sort === "name-asc") {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }

  return { data: filtered, ...rest };
};
