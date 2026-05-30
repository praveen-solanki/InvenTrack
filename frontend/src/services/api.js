import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api/v1";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor to extract data automatically
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Handle global errors here if needed
    const message = error.response?.data?.detail || error.message || "An unexpected error occurred";
    return Promise.reject(message);
  }
);

export const productAPI = {
  getAll: (params) => api.get("products/", { params }),
  getById: (id) => api.get(`products/${id}`),
  create: (data) => api.post("products/", data),
  update: (id, data) => api.put(`products/${id}`, data),
  delete: (id) => api.delete(`products/${id}`),
};

export const customerAPI = {
  getAll: (params) => api.get("customers/", { params }),
  getById: (id) => api.get(`customers/${id}`),
  create: (data) => api.post("customers/", data),
  delete: (id) => api.delete(`customers/${id}`),
};

export const orderAPI = {
  getAll: (params) => api.get("orders/", { params }),
  getById: (id) => api.get(`orders/${id}`),
  create: (data) => api.post("orders/", data),
  delete: (id) => api.delete(`orders/${id}`),
};

export default api;
