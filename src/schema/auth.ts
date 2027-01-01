import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "errors.emailRequired")
    .email("errors.emailInvalid"),
  password: z
    .string()
    .min(6, "errors.passwordMin")
    .max(72, "errors.passwordMax"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "errors.nameRequired")
      .max(50, "errors.nameMax"),
    email: z
      .string()
      .trim()
      .min(1, "errors.emailRequired")
      .email("errors.emailInvalid"),
    password: z
      .string()
      .min(8, "errors.passwordMin")
      .max(72, "errors.passwordMax"),
    confirmPassword: z.string().min(1, "errors.confirmRequired"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "errors.passwordMismatch",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
