import api from "../lib/axiosInstance.js";

const BASE = "/api/deliveryStaff";

export const loginDeliveryStaff = (payload) => api.post(`${BASE}/login`, payload);

export const registerDeliveryStaff = (payload) =>
  api.post(`${BASE}/register`, payload);
