import { z } from "zod";

export const checkoutSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "errors.fullNameMin")
    .max(80, "errors.fullNameMax"),

  email: z
    .string()
    .trim()
    .min(1, "errors.emailRequired")
    .email("errors.emailInvalid"),

  phone: z
    .string()
    .trim()
    .min(6, "errors.phoneMin")
    .max(20, "errors.phoneMax")
    .regex(/^[+\d][\d\s()-]*$/, "errors.phoneInvalid"),

  city: z.string().trim().min(2, "errors.cityMin"),
  address: z.string().trim().min(5, "errors.addressMin"),
  zip: z.string().trim().min(3, "errors.zipMin").max(12, "errors.zipMax"),
  country: z.string().trim().min(2, "errors.countryMin"),

  payment: z.enum(["card", "cash"]),
});

export const EMPTY_CHECKOUT_FORM: CheckoutFormValues = {
  fullName: "",
  email: "",
  phone: "",
  city: "",
  address: "",
  zip: "",
  country: "",
  payment: "card",
};

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
