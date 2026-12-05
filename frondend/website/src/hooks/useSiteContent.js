import { useEffect, useState } from "react";
import { CERTIFICATIONS, FAQS } from "../data/content";
import { fetchContent } from "../services/productService";
import { getImageUrl } from "../utils/imageUrl";
import { createLiveResource } from "../utils/liveResource";

// Admin panel (Website → FAQs / Certifications / OEM) se aane wala content.
// Backend na mile to data/content.js wala built-in content dikhta hai, aur
// server jaagte hi asli content apne aap aa jaata hai.
const resources = new Map();

function resourceFor(type) {
  if (!resources.has(type)) {
    resources.set(type, createLiveResource(() => fetchContent(type)));
  }
  return resources.get(type);
}

function useContent(type, fallback, map) {
  const res = resourceFor(type);
  const [data, setData] = useState(() => res.get().data);
  useEffect(() => res.subscribe((s) => setData(s.data)), [res]);
  return data ? data.map(map) : fallback;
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
