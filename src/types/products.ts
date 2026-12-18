type productCategory = "Electronics" | "Living" | "Accessories";

export type ProductsType = {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  tag?: string;
  category: productCategory;
  details?: string;
  shipping?: string;
};
