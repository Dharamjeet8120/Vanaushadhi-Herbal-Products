import api from "./api";
import { extractList } from "../utils/extractList";

// Text fields sent to / received from the backend (all optional except name).
export const PRODUCT_TEXT_FIELDS = [
  "name",
  "category",
  "botanicalName",
  "shortDescription",
  "description", // "About Product"
  "keyBenefits",
  "applications",
  "plantPartUsed",
  "form",
  "appearance",
  "packaging",
  "storageInstructions",
  "metaTitle",
  "metaDescription",
  "slug",
  // Website Herb Guide
  "herbName",
  "herbColor",
  "herbNote",
];

// Admin list: includes inactive products too.
export async function fetchProducts() {
  const response = await api.get("/products/admin/all");
  return extractList(response.data);
}

/** Ek product (inactive bhi) — 404 par null */
export async function fetchProductById(id) {
  try {
    const response = await api.get(`/products/admin/${encodeURIComponent(id)}`);
    return response.data;
  } catch (err) {
    if (err.response?.status === 404) return null;
    throw err;
  }
}

/**
 * Backend ko jaane wala JSON banata hai.
 * Khaali optional fields null jaate hain.
 */
export function toProductPayload(source, overrides = {}) {
  const payload = {};

  for (const field of PRODUCT_TEXT_FIELDS) {
    const value = typeof source[field] === "string" ? source[field].trim() : source[field];
    payload[field] = field !== "name" && (value === "" || value === undefined) ? null : value ?? "";
  }

  payload.imageUrl = source.imageUrl || null;
  payload.gallery = Array.isArray(source.gallery) ? source.gallery.filter(Boolean) : [];
  payload.active = source.active !== false;
  payload.showInHerbGuide = Boolean(source.showInHerbGuide);

  return { ...payload, ...overrides };
}

// Backend expects JSON: { name, category, botanicalName, description, imageUrl, active, ... }
export function createProduct(product) {
  return api.post("/products", product);
}

export function updateProduct(id, product) {
  return api.put(`/products/${id}`, product);
}

/** Active / Inactive badalna — baaki saari details same rehti hain */
export function setProductActive(product, active) {
  return api.patch(`/products/${product.id}/status`, { active });
}

/** Herb Guide mein dikhana / hatana (baaki details same) */
export function setProductInHerbGuide(product, show) {
  return updateProduct(product.id, toProductPayload(product, { showInHerbGuide: show }));
}

/** Copy banata hai (inactive). Returns naya product. */
export async function duplicateProduct(id) {
  const response = await api.post(`/products/${id}/duplicate`);
  return response.data;
}

/** action: "activate" | "deactivate" | "delete" → { updated, notFound } */
export async function bulkProducts(ids, action) {
  const response = await api.post("/products/bulk", { ids, action });
  return response.data;
}

export function deleteProduct(id) {
  return api.delete(`/products/${id}`);
}

// Multipart field must be called "file". Returns { imageUrl, fileName }.
export async function uploadProductImage(file) {
  const body = new FormData();
  body.append("file", file);
  const response = await api.post("/products/upload-image", body);
  return response.data;
}
