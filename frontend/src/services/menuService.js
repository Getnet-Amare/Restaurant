import axios from "axios";

const API = "http://localhost:5000/api/menu";

// READ
export const getMenus = () => axios.get(API);

// CREATE
export const createMenu = (data) => axios.post(API, data);

// UPDATE
export const updateMenu = (id, data) => axios.put(`${API}/${id}`, data);

// DELETE
export const deleteMenu = (id) => axios.delete(`${API}/${id}`);

export const toggleMenu = (id) => axios.patch(`${API}/toggle/${id}`);
