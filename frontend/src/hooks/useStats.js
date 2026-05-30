import { useQuery } from "@tanstack/react-query";
import { productAPI, customerAPI, orderAPI } from "../services/api";

export const useStats = () => {
  const productsQuery = useQuery({
    queryKey: ["products", "all"],
    queryFn: () => productAPI.getAll({ limit: 1000 }),
    refetchInterval: 60000,
  });

  const customersQuery = useQuery({
    queryKey: ["customers", "all"],
    queryFn: () => customerAPI.getAll({ limit: 1000 }),
    refetchInterval: 60000,
  });

  const ordersQuery = useQuery({
    queryKey: ["orders", "recent"],
    queryFn: () => orderAPI.getAll({ limit: 10 }),
    refetchInterval: 60000,
  });

  const isLoading = productsQuery.isLoading || customersQuery.isLoading || ordersQuery.isLoading;
  const isError = productsQuery.isError || customersQuery.isError || ordersQuery.isError;

  const products = productsQuery.data?.items || [];
  const lowStockProducts = products.filter(p => p.quantity_in_stock < 10 && p.quantity_in_stock > 0);
  const outOfStockProducts = products.filter(p => p.quantity_in_stock === 0);
  const criticalProducts = products.filter(p => p.quantity_in_stock < 10);

  return {
    stats: {
      totalProducts: productsQuery.data?.total || 0,
      totalCustomers: customersQuery.data?.total || 0,
      totalOrders: ordersQuery.data?.total || 0,
      lowStockCount: criticalProducts.length,
    },
    recentOrders: ordersQuery.data?.items?.slice(0, 5) || [],
    criticalProducts,
    isLoading,
    isError,
  };
};
