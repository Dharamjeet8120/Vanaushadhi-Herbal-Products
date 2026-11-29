import { API_BASE_URL } from "../config";
import { LOCAL_PRODUCTS } from "../data/localProducts";

// GET /api/products returns the active products as a plain array.
function toArray(response) {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.data)) return response.data;
  return [];
}

// If the backend answers, its list is used as-is (even when empty, so products
// the admin removes really disappear). The built-in list is only a fallback
// for when the backend cannot be reached at all.
export async function fetchProducts() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/products`, {
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) throw new Error(`Products fetch failed: ${response.status}`);
    return toArray(await response.json());
  } catch (error) {
    console.warn("Backend not reachable, using built-in product list:", error);
    return LOCAL_PRODUCTS;
  }
}

// GET /api/categories -> active categories in admin order:
// [{ id, name, slug, description, sortOrder, activeProductCount }]
// Purana backend / error -> null (tab website products se hi categories banati hai).
export async function fetchCategories() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/categories`, {
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return null;
    const data = await response.json();
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

// GET /api/content?type=FAQ | CERTIFICATION -> [{ id, title, body, groupName }]
// Error / purana backend -> null (tab website ka built-in content dikhta hai).
export async function fetchContent(type) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/content?type=${encodeURIComponent(type)}`, {
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return null;
    const data = await response.json();
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}
