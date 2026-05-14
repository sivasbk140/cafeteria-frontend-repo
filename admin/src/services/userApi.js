import api from "../lib/axiosInstance.js";

export const getAllUsers = () => {
  return api.get("/api/Admin");
};

export const getUserById = (id) => {
  return api.get(`/api/Admin/${id}`);
};

export const loginAdmin = (payload) => {
  return api.post("/api/Admin/login", payload);
};
