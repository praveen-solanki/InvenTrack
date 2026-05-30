import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { productAPI } from "../services/api";
import { toast } from "react-hot-toast";

export const useProducts = (params = {}) => {
  return useQuery({
    queryKey: ["products", params],
    queryFn: () => productAPI.getAll(params),
  });
};

export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productAPI.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["products", "all"] });
      toast.success("Product created successfully");
    },
    onError: (error) => {
      toast.error(error || "Failed to create product");
    },
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }) => productAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["products", "all"] });
      toast.success("Product updated successfully");
    },
    onError: (error) => {
      toast.error(error || "Failed to update product");
    },
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: productAPI.delete,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["products", "all"] });
      toast.success(data.message || "Product deleted successfully");
    },
    onError: (error) => {
      toast.error(error || "Failed to delete product");
    },
  });
};
