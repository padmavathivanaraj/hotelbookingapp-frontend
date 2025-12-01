// src/utils/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080", // adapt if your backend base is different
  withCredentials: false,           // set true only if backend uses cookies + CORS config
});

// Add Authorization header automatically if token exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Optional: central response interceptor to catch 401/403
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err?.response?.status === 401 || err?.response?.status === 403) {
      // Optional: redirect to login, clear token, show message, etc.
      // localStorage.removeItem("token");
      // window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default api;
