// Backend base URL (optional). Override per environment with VITE_API_BASE_URL.
// If the backend is not reachable the site still works using local product data
// and email-based enquiries.
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD ? "https://vanaushadhi-herbal-products.onrender.com" : "http://localhost:8080")
).replace(/\/+$/, "");

export const CONTACT = {
  email: "rsvediq2020@gmail.com",
  phone: "8130014332",
  phoneLink: "+918130014332",
};
