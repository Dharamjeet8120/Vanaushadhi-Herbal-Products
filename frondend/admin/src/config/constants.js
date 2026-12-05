// Backend ka base URL. .env file mein VITE_API_BASE_URL set karke badal sakte hain.
export const API_ORIGIN =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD ? "https://vanaushadhi-herbal-products.onrender.com" : "http://localhost:8080");

export const API_URL = `${API_ORIGIN}/api`;

// sessionStorage keys
export const STORAGE_KEYS = {
  token: "adminToken",
  username: "adminUsername",
};

// App ke saare routes ek jagah
export const ROUTES = {
  login: "/",
  dashboard: "/dashboard",
  products: "/products", // Product List
  productAdd: "/products/add", // Add Product
  productEdit: "/products/:id/edit",
  categories: "/products/categories",
  enquiries: "/enquiries",
  // Website content
  webHerbGuide: "/website/herb-guide",
  webFaqs: "/website/faqs",
  webCertifications: "/website/certifications",
  webOem: "/website/oem",
  webSettings: "/website/company",
};

export const productEditPath = (id) => `/products/${encodeURIComponent(id)}/edit`;

// Product image upload rules
export const IMAGE_RULES = {
  allowedTypes: ["image/jpeg", "image/png", "image/webp", "image/gif"],
  maxSizeBytes: 5 * 1024 * 1024,
};

// Fallback category names (agar backend se categories load na hon).
export const PRODUCT_CATEGORIES = [
  "Herbal Powders & Extracts",
  "Natural Oils",
  "Ayurvedic Lifestyle Products",
];

export const PAGE_SIZES = [10, 25, 50, 100];
