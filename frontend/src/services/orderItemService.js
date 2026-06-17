import axios from "axios";

const API_URL = "http://localhost:5000/api/orderItems";
// GET all order items
export const getOrderItems = () => axios.get(API_URL);

// GET items by orderId
export const getOrderItemsByOrder = (orderId) =>
  axios.get(`${API_URL}/order/${orderId}`);

// CREATE order item
export const createOrderItem = (data) => axios.post(API_URL, data);

// UPDATE order item
export const updateOrderItem = (id, data) =>
  axios.put(`${API_URL}/${id}`, data);

// DELETE order item
export const deleteOrderItem = (id) => axios.delete(`${API_URL}/${id}`);
