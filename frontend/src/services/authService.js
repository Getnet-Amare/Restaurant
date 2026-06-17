import api from "./axiosConfig";

// LOGIN
export const loginUser = (data) => {
  return api.post("/auth/login", data);
};
export const resetPassword = (data) => api.post("/auth/reset-password", data);
