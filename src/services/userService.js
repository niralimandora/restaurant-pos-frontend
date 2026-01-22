import api from "../utils/axios";

export const userService = {
  getAll: () => api.get("/users"),
  create: (data) => api.post("/users", data),
  remove: (id) => api.delete(`/users/${id}`),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.patch(`/users/${id}`, data),
};
