import api from "./axioInstance.js";

const BASE = "/api/customer";

export const loginCustomer = (payload) => api.post(`${BASE}/login`, payload);

export const registerCustomer = (payload) => api.post(`${BASE}/register`, payload);
