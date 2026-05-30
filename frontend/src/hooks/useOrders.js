import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { orderAPI } from "../services/api";
import { toast } from "react-hot-toast";

export const useOrders = (params = {}) => {
  return useQuery({
    queryKey: ["orders", params],
    queryFn: () => orderAPI.getAll(params),
  });
};

export const useOrder = (id) => {
  return useQuery({
    queryKey: ["orders", id],
    queryFn: () => orderAPI.getById(id),
    enabled: !!id,
  });
};

export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: orderAPI.create,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["products", "all"] });
      toast.success(`Order #${data.id} created successfully!`);
    },
    onError: (error) => {
      toast.error(error || "Failed to create order");
    },
  });
};

export const useCancelOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: orderAPI.delete,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["products", "all"] });
      toast.success(data.message || "Order cancelled and stock restored");
    },
    onError: (error) => {
      toast.error(error || "Failed to cancel order");
    },
  });
};
