// Known categories first, in this order; any other category the admin types follows.
export const CATEGORY_ORDER = [
  "Herbal Powders & Extracts",
  "Natural Oils",
  "Ayurvedic Lifestyle Products",
];

const OTHER = "Other Products";

export const OTHER_CATEGORY = OTHER;

/**
 * Products ko category ke hisaab se group karta hai.
 * `categories` (backend se, admin ka order) diya ho to wahi order + description use hota hai.
 * Returns [{ category, slug, description, products }]
 */
export function groupByCategory(products, categories) {
  const map = new Map();
  for (const product of products) {
    const key = (product.category || "").trim() || OTHER;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(product);
  }

  const meta = new Map((categories || []).map((c) => [c.name, c]));
  const preferred = categories && categories.length ? categories.map((c) => c.name) : CATEGORY_ORDER;
  const known = preferred.filter((c) => map.has(c));
  const extra = [...map.keys()].filter((c) => !preferred.includes(c) && c !== OTHER);
  const order = [...known, ...extra, ...(map.has(OTHER) ? [OTHER] : [])];

  return order.map((category) => ({
    category,
    slug: meta.get(category)?.slug || "",
    description: meta.get(category)?.description || "",
    products: map.get(category).slice().sort((a, b) => (a.name || "").localeCompare(b.name || "")),
  }));
}

// "* Natural ingredient\n* Bulk supply" -> ["Natural ingredient", "Bulk supply"]
export function splitLines(text) {
  return (text || "")
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*[*\-•]\s*/, "").trim())
    .filter(Boolean);
}

// "Face masks, herbal soaps" -> ["Face masks", "herbal soaps"]
export function splitList(text) {
  return (text || "")
    .split(/[,\n]/)
    .map((item) => item.replace(/^\s*[*\-•]\s*/, "").trim())
    .filter(Boolean);
}
