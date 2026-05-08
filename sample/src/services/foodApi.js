import api from "../lib/axiosInstance.js";

const BASE = "/api/admin/food";

export const getFoodItems = () => api.get(`${BASE}/items`);

export const getFoodItemById = (id) => api.get(`${BASE}/item/${id}`);

export const createFoodItem = (data) => api.post(`${BASE}/item`, data);

export const updateFoodItem = (id, data) => api.put(`${BASE}/item/${id}`, data);

export const deleteFoodItem = (id) => api.delete(`${BASE}/item/${id}`);

export const getFoodItemsByCategory = (category) =>
  api.get(`${BASE}/items/category/${category}`);

export const getLowStockItems = (threshold = 10) =>
  api.get(`${BASE}/items/low-stock`, { params: { threshold } });

export const searchFoodItems = (keyword) =>
  api.get(`${BASE}/items/search`, { params: { keyword } });
