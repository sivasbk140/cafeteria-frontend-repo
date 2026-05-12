import api from "../lib/axiosInstance.js";

export const getAllUsers = () => {
  return api.get("/api/admin/users");
};

export const getUserById = (id) => {
  return api.get(`/api/admin/users/${id}`);
};
