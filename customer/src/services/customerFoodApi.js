import api from "./axioInstance.js";

const BASE = "/api/customer/food";

export const getAvailableItems = () => api.get(`${BASE}/items/available`);

export const getItemsByCategory = (category) =>
  api.get(`${BASE}/items/category/${encodeURIComponent(category)}`);

export const searchItems = (keyword) =>
  api.get(`${BASE}/items/search`, { params: { keyword } });

export const getAllMenus = () => api.get(`${BASE}/menus`);

export const getMenuForDay = (day) => api.get(`${BASE}/menu/day/${day}`);
