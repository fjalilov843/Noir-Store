import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema";
import { Loader2, Check, X } from "lucide-react";
import { useTranslation } from "react-i18next";

import {
  CATEGORIES,
  EMPTY_PRODUCT_FORM,
  productSchema,
  ERROR_TEXT,
  type ProductFormValues,
} from "../../schema/productSchema";
import type { AppError } from "../../utils/appError";
import Field from "../ui/Field";
import Eyebrow from "../ui/Eyebrow";
import Btn from "../ui/Btn";

type ProductFormProps = {
  initialValues?: ProductFormValues;
  onClose: () => void;
  onSubmit: (values: ProductFormValues) => void;
  isPending: boolean;
  serverError?: AppError | null;
};

const inputClass =
  "bg-surface placeholder:text-muted-dark ease-smooth w-full min-w-0 border px-[clamp(12px,1.6vw,16px)] py-[clamp(10px,1.4vw,12px)] font-sans text-lg text-white transition-colors duration-200 focus:outline-none border-border hover:border-border-hover focus:border-lime";

const ProductForm = ({
  initialValues,
  onClose,
  onSubmit,
  isPending,
  serverError,
}: ProductFormProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isEdit = Boolean(initialValues);
  const { t } = useTranslation("admin");
  const { t: tCommon } = useTranslation();

  const errText = (key?: string) =>
    key ? t(key, { defaultValue: ERROR_TEXT[key] ?? key }) : undefined;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: standardSchemaResolver(productSchema),
    defaultValues: initialValues ?? EMPTY_PRODUCT_FORM,
  });

  useEffect(() => {
    const d = dialogRef.current;
    if (d && !d.open) d.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="bg-panel-light border-border-hover m-auto w-[calc(100%-32px)] max-w-[520px] overflow-hidden border p-0 opacity-0 transition-all transition-discrete duration-200 ease-out backdrop:bg-black/50 open:opacity-100 starting:open:opacity-0"
      onClose={onClose}
      onCancel={(e) => isPending && e.preventDefault()}
      aria-labelledby="dialog-title"
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="product-form-scroll flex max-h-[88dvh] flex-col gap-[clamp(18px,2.4vw,26px)] overflow-y-auto p-[clamp(18px,2.4vw,26px)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <Eyebrow>
              {t(isEdit ? "form.editEyebrow" : "form.addEyebrow")}
            </Eyebrow>
            <h2
              id="dialog-title"
              className="font-heading leading-heading mt-1.5 mb-4 text-[clamp(22px,2.6vw,30px)] font-bold tracking-tight text-white"
            >
              {t(isEdit ? "form.editTitle" : "form.addTitle")}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            aria-label={t("form.close", { defaultValue: "Close" })}
            className="text-muted hover:text-lime ease-smooth cursor-pointer p-1 transition-colors duration-300 disabled:cursor-default disabled:opacity-50"
          >
            <X className="size-5" strokeWidth={1.5} />
          </button>
        </div>

        <Field
          label={t("form.name")}
          htmlFor="name"
          error={errText(errors.name?.message)}
        >
          <input
            id="name"
            placeholder={t("form.placeName", {
              defaultValue: "e.g. Studio Headphones",
            })}
            className={inputClass}
            {...register("name")}
          />
        </Field>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field
            label={t("form.category")}
            htmlFor="category"
            error={errText(errors.category?.message)}
          >
            <select
              id="category"
              className={inputClass}
              {...register("category")}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </Field>

          <Field
            label={t("form.price")}
            htmlFor="price"
            error={errText(errors.price?.message)}
          >
            <input
              id="price"
              type="number"
              placeholder="0.00"
              step="any"
              className={inputClass}
              {...register("price")}
            />
          </Field>
        </div>

        <Field
          label={t("form.image")}
          htmlFor="image"
          error={errText(errors.image?.message)}
        >
          <input
            id="image"
            placeholder={t("form.placeImage", { defaultValue: "https://..." })}
            className={inputClass}
            {...register("image")}
          />
        </Field>

        <Field
          label={t("form.description")}
          htmlFor="description"
          error={errText(errors.description?.message)}
        >
          <textarea
            id="description"
            rows={3}
            placeholder={t("form.placeDescription", {
              defaultValue: "A few words about the object...",
            })}
            className={`${inputClass} min-h-[84px] resize-y`}
            {...register("description")}
          />
        </Field>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field
            label={t("form.tag")}
            htmlFor="tag"
            error={errText(errors.tag?.message)}
          >
            <input
              id="tag"
              placeholder={t("form.placeTag", { defaultValue: "e.g. New" })}
              className={inputClass}
              {...register("tag")}
            />
          </Field>

          <Field
            label={t("form.shipping")}
            htmlFor="shipping"
            error={errText(errors.shipping?.message)}
          >
            <input
              id="shipping"
              placeholder={t("form.placeShipping", {
                defaultValue: "e.g. Free delivery in 2-4 days",
              })}
              className={inputClass}
              {...register("shipping")}
            />
          </Field>
        </div>

        <Field
          label={t("form.details")}
          htmlFor="details"
          error={errText(errors.details?.message)}
        >
          <textarea
            id="details"
            rows={3}
            placeholder={t("form.placeDetails", {
              defaultValue: "Materials, dimensions, care...",
            })}
            className={`${inputClass} min-h-[84px] resize-y`}
            {...register("details")}
          />
        </Field>

        {serverError && (
          <p
            role="alert"
            className="border-danger/40 bg-danger/10 text-danger border px-4 py-2 font-sans text-base"
          >
            {tCommon(serverError.key, { defaultValue: serverError.message })}
          </p>
        )}

        <div className="mt-1 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
          <Btn
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isPending}
            className="w-full sm:w-auto"
          >
            {t("form.cancel")}
          </Btn>

          <Btn
            type="submit"
            variant="lime"
            disabled={isPending}
            icon={
              isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : isEdit ? undefined : (
                <Check className="size-4" />
              )
            }
            className="w-full sm:w-auto"
          >
            {isPending
              ? t("form.saving")
              : isEdit
                ? t("form.save")
                : t("form.add")}
          </Btn>
        </div>
      </form>
    </dialog>
  );
};

export default ProductForm;
