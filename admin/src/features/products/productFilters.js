import { PRODUCT_CATEGORIES } from "../../config/constants";
import { parseList } from "../../hooks/useQueryState";
import { inRange, resolveRange, toDate } from "../../utils/dateRange";

// URL query defaults — module level par taaki reference stable rahe
export const PRODUCT_QUERY_DEFAULTS = {
  q: "", // search text
  in: "all", // search kahan: all | name | botanical | slug | description
  cat: "", // "A|B" multi-select categories
  status: "", // "" | active | inactive
  quality: "", // "" | with-image | no-image | no-desc | no-seo | complete | incomplete
  date: "", // date preset (dateRange.js)
  from: "",
  to: "",
  sort: "newest",
  view: "table", // table | grid
  page: "1",
  size: "10",
};

export const SEARCH_IN_OPTIONS = [
  { value: "all", label: "All fields" },
  { value: "name", label: "Name" },
  { value: "botanical", label: "Botanical" },
  { value: "slug", label: "Slug" },
  { value: "description", label: "Description" },
];

export const QUALITY_OPTIONS = [
  { value: "", label: "Any" },
  { value: "complete", label: "Complete details (100%)" },
  { value: "incomplete", label: "Incomplete details" },
  { value: "with-image", label: "Has image" },
  { value: "no-image", label: "Missing image" },
  { value: "no-desc", label: "Missing description" },
  { value: "no-seo", label: "Missing SEO (meta title/desc)" },
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "name-asc", label: "Name A → Z" },
  { value: "name-desc", label: "Name Z → A" },
  { value: "cat-asc", label: "Category A → Z" },
  { value: "cat-desc", label: "Category Z → A" },
  { value: "status-asc", label: "Active first" },
  { value: "status-desc", label: "Inactive first" },
  { value: "score-desc", label: "Most complete" },
  { value: "score-asc", label: "Least complete" },
];

const has = (value) => typeof value === "string" ? value.trim() !== "" : Boolean(value);

// Product ki details kitni bhari hain (website / SEO ke liye) — 0 se 100
const SCORE_FIELDS = [
  ["imageUrl", "Image"],
  ["category", "Category"],
  ["botanicalName", "Botanical name"],
  ["shortDescription", "Short description"],
  ["description", "Full description"],
  ["keyBenefits", "Key benefits"],
  ["applications", "Applications"],
  ["metaTitle", "Meta title"],
  ["metaDescription", "Meta description"],
];

export function completeness(product) {
  const missing = SCORE_FIELDS.filter(([field]) => !has(product[field])).map(([, label]) => label);
  const score = Math.round(((SCORE_FIELDS.length - missing.length) / SCORE_FIELDS.length) * 100);
  return { score, missing };
}

export function productDate(product) {
  return product.updatedAt || product.createdAt || product.createdDate || null;
}

export function categoryOf(product) {
  return (product.category || "").trim() || "Uncategorised";
}

export function isActive(product) {
  return product.active !== false;
}

function searchableText(product, field) {
  switch (field) {
    case "name":
      return [product.name];
    case "botanical":
      return [product.botanicalName];
    case "slug":
      return [product.slug];
    case "description":
      return [product.shortDescription, product.description];
    default:
      return [
        product.name,
        product.botanicalName,
        product.category,
        product.slug,
        product.shortDescription,
        product.description,
        product.applications,
        product.plantPartUsed,
        product.form,
      ];
  }
}

function compareIds(a, b) {
  const na = Number(a);
  const nb = Number(b);
  if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
  return String(a).localeCompare(String(b));
}

function compareCreated(a, b) {
  const da = toDate(a.createdAt || a.createdDate);
  const db = toDate(b.createdAt || b.createdDate);
  if (da && db && da.getTime() !== db.getTime()) return da - db;
  return compareIds(a.id, b.id);
}

const text = (value) => (value || "").toString();

const SORTERS = {
  newest: (a, b) => compareCreated(b, a),
  oldest: (a, b) => compareCreated(a, b),
  "name-asc": (a, b) => text(a.name).localeCompare(text(b.name)),
  "name-desc": (a, b) => text(b.name).localeCompare(text(a.name)),
  "cat-asc": (a, b) => categoryOf(a).localeCompare(categoryOf(b)) || text(a.name).localeCompare(text(b.name)),
  "cat-desc": (a, b) => categoryOf(b).localeCompare(categoryOf(a)) || text(a.name).localeCompare(text(b.name)),
  "status-asc": (a, b) => Number(isActive(b)) - Number(isActive(a)) || text(a.name).localeCompare(text(b.name)),
  "status-desc": (a, b) => Number(isActive(a)) - Number(isActive(b)) || text(a.name).localeCompare(text(b.name)),
  "score-desc": (a, b) => completeness(b).score - completeness(a).score,
  "score-asc": (a, b) => completeness(a).score - completeness(b).score,
};

/** Saare filters + sort ek saath lagata hai */
export function filterProducts(products, query) {
  const term = query.q.trim().toLowerCase();
  const categories = parseList(query.cat);
  const range = resolveRange(query.date, query.from, query.to);

  const result = products.filter((product) => {
    if (categories.length && !categories.includes(categoryOf(product))) return false;
    if (query.status === "active" && !isActive(product)) return false;
    if (query.status === "inactive" && isActive(product)) return false;

    switch (query.quality) {
      case "with-image":
        if (!has(product.imageUrl)) return false;
        break;
      case "no-image":
        if (has(product.imageUrl)) return false;
        break;
      case "no-desc":
        if (has(product.description) || has(product.shortDescription)) return false;
        break;
      case "no-seo":
        if (has(product.metaTitle) && has(product.metaDescription)) return false;
        break;
      case "complete":
        if (completeness(product).score < 100) return false;
        break;
      case "incomplete":
        if (completeness(product).score === 100) return false;
        break;
      default:
        break;
    }

    if (query.date && !inRange(productDate(product), range)) return false;

    if (!term) return true;
    return searchableText(product, query.in)
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(term));
  });

  return result.sort(SORTERS[query.sort] || SORTERS.newest);
}

/** Category list: backend categories (unke order mein) pehle, phir jo aur products mein use hui hain */
export function categoryCounts(products, categoryNames = PRODUCT_CATEGORIES) {
  const counts = new Map(categoryNames.map((c) => [c, 0]));
  for (const product of products) {
    const key = categoryOf(product);
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return [...counts.entries()].map(([name, count]) => ({ name, count }));
}
