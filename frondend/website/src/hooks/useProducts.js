import { useCallback, useEffect, useState } from "react";
import { LOCAL_PRODUCTS } from "../data/localProducts";
import { fetchCategories, fetchProducts } from "../services/productService";
import { createLiveResource } from "../utils/liveResource";

// Products + categories ek saath. Admin ne jo category "Hidden" ki hai,
// uske products website par nahi dikhte. Backend na mile to null.
async function loadCatalog() {
  const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()]);
  if (products == null) return null;
  if (!categories || categories.length === 0) return { products, categories: null };
  const visible = new Set(categories.map((c) => c.name.toLowerCase()));
  return {
    products: products.filter((p) => !p.category || visible.has(p.category.trim().toLowerCase())),
    categories,
  };
}

// Saare pages ek hi request share karte hain (har page par dobara download nahi).
const catalog = createLiveResource(loadCatalog);

function view(s) {
  if (s.data) return { products: s.data.products, categories: s.data.categories, loading: false, error: "" };
  if (s.loading) return { products: [], categories: null, loading: true, error: "" };
  // Server abhi jaag raha hai: tab tak built-in list, data aate hi apne aap badal jaayegi
  return { products: LOCAL_PRODUCTS, categories: null, loading: false, error: "" };
}

export function useProducts() {
  const [state, setState] = useState(() => view(catalog.get()));

  useEffect(() => catalog.subscribe((s) => setState(view(s))), []);

  const retry = useCallback(() => {
    catalog.retry();
  }, []);

  return { ...state, retry };
}
