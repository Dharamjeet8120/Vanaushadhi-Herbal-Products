export function slugify(value = "") {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function titleFromSlug(slug = "") {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) =>
      word === "and"
        ? "&"
        : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
}

export function productSlug(product) {
  return product.slug || slugify(product.name || String(product.id));
}
