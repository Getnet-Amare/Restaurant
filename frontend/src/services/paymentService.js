import api from "./axiosConfig";

// CREATE
export const createPayment = (data) => api.post("/payment", data);

// READ ALL
export const getPayments = () => api.get("/payment");

// READ ONE
export const getPayment = (id) => api.get(`/payment/${id}`);

// UPDATE
export const updatePayment = (id, data) => api.put(`/payment/${id}`, data);

// DELETE
export const deletePayment = (id) => api.delete(`/payment/${id}`);
