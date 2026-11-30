import { HERBS } from "../data/content";
import { splitList } from "./categories";

/**
 * Herb Guide ki list.
 * - Naya backend: admin mein jin products par "Herb Guide mein dikhayein" on hai, wahi.
 * - Purana backend / offline: data/content.js ki built-in HERBS list.
 * Returns [{ key, name, botanical, part, color, uses, about, product, productName }]
 */
export function herbEntries(products) {
  const managedByAdmin = products.some((p) => p.showInHerbGuide !== undefined && p.showInHerbGuide !== null);

  if (managedByAdmin) {
    return products
      .filter((p) => p.showInHerbGuide)
      .map((p) => ({
        key: slugKey(p.herbName || p.name),
        name: p.herbName || p.name,
        botanical: p.botanicalName || "",
        part: p.plantPartUsed || "",
        color: p.herbColor || "",
        uses: splitList(p.applications),
        about: p.herbNote || p.shortDescription || p.description || "",
        product: p,
        productName: p.name,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  const byName = new Map(products.map((p) => [p.name.toLowerCase(), p]));
  return HERBS.map((h) => ({
    key: slugKey(h.name),
    name: h.name,
    botanical: h.botanical,
    part: h.part,
    color: h.color,
    uses: h.uses,
    about: h.about,
    product: byName.get(h.product.toLowerCase()) || null,
    productName: h.product,
  }));
}

function slugKey(text) {
  return (text || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
