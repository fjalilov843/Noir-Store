import { z } from "zod";
import type { ProductsType } from "../types/products";

export const CATEGORIES = ["Electronics", "Living", "Accessories"] as const;

const categorySchema = z.enum(CATEGORIES, {
  message: "errors.categoryRequired",
});

export const productSchema = z.object({
  name: z.string().min(2, "errors.nameMin").max(100, "errors.nameMax"),

  price: z.preprocess(
    (value) => {
      if (value === "" || value === null || value === undefined)
        return undefined;
      if (typeof value === "string") return Number(value);
      return value;
    },
    z
      .number({ message: "errors.priceRequired" })
      .positive("errors.pricePositive")
      .max(1_000_000, "errors.priceMax"),
  ),

  description: z
    .string()
    .min(10, "errors.descriptionMin")
    .max(1000, "errors.descriptionMax"),

  image: z.string().min(1, "errors.imageRequired").url("errors.imageUrl"),

  tag: z.string().max(50, "errors.tagMax").optional(),

  category: categorySchema,

  details: z.string().max(1000, "errors.detailsMax").optional(),

  shipping: z.string().max(500, "errors.shippingMax").optional(),
});

export type ProductFormValues = z.infer<typeof productSchema>;

export const EMPTY_PRODUCT_FORM: ProductFormValues = {
  name: "",
  price: 0,
  description: "",
  image: "",
  tag: "",
  category: CATEGORIES[0],
  details: "",
  shipping: "",
};

/** Единый словарь fallback-текстов (на случай, если i18n-ключ не переведён) */
export const ERROR_TEXT: Record<string, string> = {
  "errors.nameMin": "Name must be at least 2 characters",
  "errors.nameMax": "Name must be at most 100 characters",
  "errors.priceRequired": "Enter a price",
  "errors.pricePositive": "Price must be greater than 0",
  "errors.priceMax": "Price is too large",
  "errors.descriptionMin": "Description must be at least 10 characters",
  "errors.descriptionMax": "Description must be at most 1000 characters",
  "errors.imageRequired": "Image URL is required",
  "errors.imageUrl": "Enter a valid image URL",
  "errors.tagMax": "Tag is too long",
  "errors.categoryRequired": "Choose a category",
  "errors.detailsMax": "Details are too long",
  "errors.shippingMax": "Shipping info is too long",
};

type TranslateFn = (key: string, options?: { defaultValue?: string }) => string;

export function getFieldErrors(
  issues: z.ZodIssue[],
  t?: TranslateFn,
): Partial<Record<keyof ProductFormValues, string>> {
  const result: Partial<Record<keyof ProductFormValues, string>> = {};

  for (const issue of issues) {
    const field = issue.path[0];
    if (typeof field !== "string") continue;
    if (field in result) continue;

    const key = issue.message;
    const fallback = ERROR_TEXT[key] ?? issue.message;

    result[field as keyof ProductFormValues] = t
      ? t(key, { defaultValue: fallback })
      : fallback;
  }

  return result;
}

export function toFormValues(product: ProductsType): ProductFormValues {
  return {
    name: product.name,
    price: product.price,
    description: product.description,
    image: product.image,
    tag: product.tag ?? "",
    category: product.category,
    details: product.details ?? "",
    shipping: product.shipping ?? "",
  };
}
