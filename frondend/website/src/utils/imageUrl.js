import { API_BASE_URL } from "../config";

export function getImageUrl(imageName) {
  if (!imageName) return "";

  if (/^https?:\/\//i.test(imageName)) return imageName;

  // Bundled images in /public/images are served by the site itself.
  if (imageName.startsWith("/images/")) return imageName;

  if (imageName.startsWith("/")) return `${API_BASE_URL}${imageName}`;

  return `${API_BASE_URL}/product-images/${imageName}`;
}
