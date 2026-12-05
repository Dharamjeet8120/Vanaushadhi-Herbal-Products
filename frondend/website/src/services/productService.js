import { API_BASE_URL } from "../config";

// Browser / CDN purana jawab na dikhaye — hamesha naya data
const FETCH_OPTS = { cache: "no-store" };

// GET /api/products returns the active products as a plain array.
function toArray(response) {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.data)) return response.data;
  return [];
}

// Backend jawab de to uski list jaisi hai waisi (khaali bhi) use hoti hai.
// Backend na mile to null — useProducts tab built-in list dikhata hai aur
// peeche se dobara try karta rehta hai.
export async function fetchProducts() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/products`, {
      ...FETCH_OPTS,
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) throw new Error(`Products fetch failed: ${response.status}`);
    return toArray(await response.json());
  } catch (error) {
    console.warn("Backend not reachable (server jaag raha ho sakta hai), retrying:", error);
    return null;
  }
}

// GET /api/categories -> active categories in admin order:
// [{ id, name, slug, description, sortOrder, activeProductCount }]
// Purana backend / error -> null (tab website products se hi categories banati hai).
export async function fetchCategories() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/categories`, {
      ...FETCH_OPTS,
      signal: AbortSignal.timeout(20000),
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
      ...FETCH_OPTS,
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) return null;
    const data = await response.json();
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}
