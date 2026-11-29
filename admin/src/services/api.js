import axios from "axios";
import { API_URL, ROUTES } from "../config/constants";
import { clearSession, getToken } from "./authStorage";

const api = axios.create({
  baseURL: API_URL,
});

// Har request ke saath login token bhejein
api.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Token expire / invalid ho to session saaf karke login par bhejein
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginCall = error.config?.url?.includes("/admin/login");

    if (error.response?.status === 401 && !isLoginCall) {
      clearSession();
      window.location.assign(ROUTES.login);
    }

    return Promise.reject(error);
  }
);

export default api;
