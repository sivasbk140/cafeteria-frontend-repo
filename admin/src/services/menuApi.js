import api from "../lib/axiosInstance.js";

const BASE = "/api/admin/food/menu";

// =======================
// ✅ MENU CRUD
// =======================

// Get all menus
export const getMenus = () => api.get(BASE);



// Create new menu
export const createMenu = (data) => api.post(BASE, data);

// Update menu
export const updateMenu = (id, data) => api.put(`${BASE}/${id}`, data);

// Delete menu
export const deleteMenu = (id) => api.delete(`${BASE}/${id}`);

// =======================
// 🔥 EXTRA (BONUS APIs)
// =======================

// Get menus by day (MONDAY, TUESDAY...)
export const getMenusByDay = (day) => api.get(`${BASE}/day/${day}`);


