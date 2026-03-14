import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
});
// Add token automatically if logged in
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // store JWT on login
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
