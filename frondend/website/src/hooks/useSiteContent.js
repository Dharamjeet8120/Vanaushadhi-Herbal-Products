import { useEffect, useState } from "react";
import { CERTIFICATIONS, FAQS } from "../data/content";
import { fetchContent } from "../services/productService";
import { getImageUrl } from "../utils/imageUrl";

// Admin panel (Website → FAQs / Certifications) se aane wala content.
// Backend na mile to data/content.js wala built-in content dikhta hai.
const cache = new Map();

function load(type) {
  if (!cache.has(type)) {
    cache.set(type, fetchContent(type));
  }
  return cache.get(type);
}

function useContent(type, fallback, map) {
  const [items, setItems] = useState(fallback);
  useEffect(() => {
    let cancelled = false;
    load(type).then((data) => {
      if (!cancelled && data) setItems(data.map(map));
    });
    return () => {
      cancelled = true;
    };
  }, [type, fallback, map]);
  return items;
}

const toFaq = (i) => ({ q: i.title, a: i.body || "", group: i.groupName || "General" });
const toCert = (i) => ({ name: i.title, text: i.body || "" });

/** [{ q, a, group }] */
export function useFaqs() {
  return useContent("FAQ", FAQS, toFaq);
}

/** [{ name, text }] */
export function useCertifications() {
  return useContent("CERTIFICATION", CERTIFICATIONS, toCert);
}

const NO_ITEMS = [];
const toOem = (i) => ({
  id: i.id,
  title: i.title,
  text: i.body || "",
  group: i.groupName || "",
  image: getImageUrl(i.imageUrl),
});

/** OEM gallery (admin → Website → OEM Gallery): [{ id, title, text, group, image }] */
export function useOemItems() {
  return useContent("OEM", NO_ITEMS, toOem);
}
