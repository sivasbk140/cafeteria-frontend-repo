import api from "../lib/axiosInstance.js";

export const getAssignedOrders = (staffId) =>
  api.get(`/api/delivery/order/assignedstaff/${staffId}`);

export const markOrderDelivered = (orderId, staffId) =>
  api.patch(`/api/delivery/order/${orderId}/deliver?staffId=${staffId}`);

export const getAdminOrderById = (orderId) =>
  api.get(`/api/admin/orders/${orderId}`);
