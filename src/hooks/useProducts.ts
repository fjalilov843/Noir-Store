import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";
import {
  addProduct,
  deleteProduct,
  editProduct,
  getProduct,
  getProducts,
} from "../data/products";
import type { ProductsType } from "../types/products";

export const useProducts = () => {
  return useQuery({
    queryKey: queryKeys.products,
    queryFn: getProducts,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });
};

export const useProduct = (id: number) => {
  return useQuery({
    queryKey: queryKeys.product(id as number),
    queryFn: () => getProduct(id as number),
    enabled: Boolean(id),
    staleTime: 5 * 60 * 1000,
  });
};

export const useAddProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.products });
    },
  });
};

export const useEditProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      product,
    }: {
      id: number;
      product: Omit<ProductsType, "id">;
    }) => editProduct(id, product),

    onSuccess: (updated, { id, product }) => {
      queryClient.setQueryData<ProductsType[]>(queryKeys.products, (old) => {
        if (!old) return old;
        return old.map((p) =>
          p.id === id
            ? {
                ...p,
                ...product,
                ...(updated && typeof updated === "object" ? updated : {}),
              }
            : p,
        );
      });

      queryClient.invalidateQueries({ queryKey: queryKeys.product(id) });
    },
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: number }) => deleteProduct(id),
    onSuccess: (_data, { id }) => {
      queryClient.removeQueries({ queryKey: queryKeys.product(id) });
      queryClient.invalidateQueries({
        queryKey: queryKeys.products,
        exact: true,
      });
    },
  });
};
