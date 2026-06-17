import api from "./axiosConfig";

// 🔵 GET all tables
export const getTables = () => api.get("/table");
export const createTable = (data) => api.post("/table", data);
export const updateTable = (id, data) => api.put(`/table/${id}`, data);
export const deleteTable = (id) => api.delete(`/table/${id}`);
