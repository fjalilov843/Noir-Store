import { useState } from "react";
import { toAppError } from "../utils/appError";
import type { ProductFormValues } from "../schema/productSchema";
import type { ProductsType } from "../types/products";
import { useAddProduct, useDeleteProduct, useEditProduct } from "./useProducts";
export const useProductsCrud = () => {
  const [formTarget, setFormTarget] = useState<ProductsType | "add" | null>(
    null,
  );
  const [deleteTarget, setDeleteTarget] = useState<ProductsType | null>(null);

  const add = useAddProduct();
  const edit = useEditProduct();
  const del = useDeleteProduct();

  const activeFormMutation = formTarget === "add" ? add : edit;

  const openAdd = () => setFormTarget("add");
  const openEdit = (product: ProductsType) => setFormTarget(product);
  const openDelete = (product: ProductsType) => setDeleteTarget(product);

  const closeForm = () => {
    setFormTarget(null);
    add.reset();
    edit.reset();
  };

  const closeDelete = () => {
    setDeleteTarget(null);
    del.reset();
  };

  const submitForm = (values: ProductFormValues) => {
    if (formTarget === "add") {
      add.mutate(values, { onSuccess: closeForm });
    } else if (formTarget) {
      edit.mutate(
        { id: formTarget.id, product: values },
        { onSuccess: closeForm },
      );
    }
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    del.mutate({ id: deleteTarget.id }, { onSuccess: closeDelete });
  };

  return {
    formTarget,
    openAdd,
    openEdit,
    closeForm,
    submitForm,
    isFormPending: activeFormMutation.isPending,
    formError: activeFormMutation.error
      ? toAppError(activeFormMutation.error)
      : null,

    deleteTarget,
    openDelete,
    closeDelete,
    confirmDelete,
    isDeletePending: del.isPending,
    deleteError: del.error ? toAppError(del.error) : null,
  };
};
