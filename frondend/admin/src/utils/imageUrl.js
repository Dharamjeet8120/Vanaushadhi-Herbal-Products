import { API_ORIGIN } from "../config/constants";

// Backend jo bhi bheje (full URL / relative path / sirf filename), usse
// browser mein dikhne layak image URL banata hai.
export function getImageUrl(value) {
  if (!value || typeof value !== "string") {
    return "";
  }

  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  if (value.startsWith("/")) {
    return `${API_ORIGIN}${value}`;
  }

  return `${API_ORIGIN}/product-images/${encodeURIComponent(value)}`;
}
