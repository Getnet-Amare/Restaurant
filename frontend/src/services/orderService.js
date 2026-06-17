import api from "./axiosConfig";

// ================= GET ALL ORDERS =================
export const getOrders = () => {
  return api.get("/order");
};

// ================= GET ORDER BY ID =================
export const getOrderById = (id) => {
  return api.get(`/order/${id}`);
};

// ================= CREATE ORDER =================
export const createOrder = (data) => {
  return api.post("/order", data);
};

// ================= UPDATE ORDER =================
export const updateOrder = (id, data) => {
  return api.put(`/order/${id}`, data);
};

// ================= UPDATE STATUS =================
export const updateOrderStatus = (id, data) => {
  return api.patch(`/orders/status/${id}`, data);
};

// ================= DELETE ORDER =================
export const deleteOrder = (id) => {
  return api.delete(`/order/${id}`);
};

// ================= GET PAYMENTS =================
export const getPayments = () => {
  return api.get("/payment");
};
