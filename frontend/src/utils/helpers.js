/**
 * Formats a number as USD currency.
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

/**
 * Formats a date string into a readable date.
 */
export const formatDate = (date) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

/**
 * Formats a date string into a readable date and time.
 */
export const formatDateTime = (date) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

/**
 * Returns stock status label and color based on quantity.
 */
export const getStockStatus = (qty) => {
  if (qty <= 0) {
    return { label: "Out of Stock", color: "text-danger-600 bg-danger-50 border-danger-100" };
  }
  if (qty < 10) {
    return { label: "Low Stock", color: "text-amber-600 bg-amber-50 border-amber-100" };
  }
  return { label: "In Stock", color: "text-success-600 bg-success-50 border-success-100" };
};

/**
 * Returns Tailwind color class based on order status.
 */
export const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case "pending":
      return "text-blue-600 bg-blue-50 border-blue-100";
    case "processing":
      return "text-purple-600 bg-purple-50 border-purple-100";
    case "completed":
      return "text-success-600 bg-success-50 border-success-100";
    case "cancelled":
      return "text-danger-600 bg-danger-50 border-danger-100";
    default:
      return "text-slate-600 bg-slate-50 border-slate-100";
  }
};
