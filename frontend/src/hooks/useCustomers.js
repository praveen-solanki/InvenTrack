import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { customerAPI } from "../services/api";
import { toast } from "react-hot-toast";

export const useCustomers = (params = {}) => {
  return useQuery({
    queryKey: ["customers", params],
    queryFn: () => customerAPI.getAll(params),
  });
};

export const useCreateCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: customerAPI.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      queryClient.invalidateQueries({ queryKey: ["customers", "all"] });
      toast.success("Customer added successfully");
    },
    onError: (error) => {
      toast.error(error || "Failed to add customer");
    },
  });
};

export const useDeleteCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: customerAPI.delete,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      queryClient.invalidateQueries({ queryKey: ["customers", "all"] });
      toast.success(data.message || "Customer deleted successfully");
    },
    onError: (error) => {
      toast.error(error || "Failed to delete customer");
    },
  });
};
