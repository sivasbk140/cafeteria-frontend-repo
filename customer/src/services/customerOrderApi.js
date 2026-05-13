import api from "./axioInstance.js";

const BASE = "/api/customer/orders";

export const addCartItem = ({ userId, foodItemName, quantity = 1 }) =>
  api.post(`${BASE}/cart/add`, null, {
    params: { userId, foodItemName, quantity },
  });

export const viewCart = (userId) => api.get(`${BASE}/cart/${userId}`);

export const removeCartItem = ({ userId, foodItemName, quantity = 1 }) =>
  api.delete(`${BASE}/cart/${userId}/remove`, {
    params: { foodItemName, quantity },
  });

export const checkoutCart = (userId, deliveryRequest) =>
  api.post(`${BASE}/cart/${userId}/checkout`, deliveryRequest);

export const getCustomerOrders = (userId) => api.get(`${BASE}/user/${userId}`);

export const getCustomerOrderDetail = ({ orderId, userId }) =>
  api.get(`${BASE}/${orderId}`, { params: { userId } });

export const cancelCustomerOrder = (orderId, userId) =>
  api.patch(`${BASE}/${orderId}/cancel`, null, { params: { userId } });
