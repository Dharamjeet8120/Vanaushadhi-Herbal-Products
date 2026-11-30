import { useCallback, useEffect, useState } from "react";
import { fetchCategories, fetchProducts } from "../services/productService";

// One shared request: the list page, the details page and search all
// reuse it instead of re-downloading every product on each navigation.
let cachedRequest = null;

// Products + categories ek saath. Admin ne jo category "Hidden" ki hai,
// uske products website par nahi dikhte.
async function loadCatalog() {
  const [products, categories] = await Promise.all([fetchProducts(), fetchCategories()]);
  if (!categories || categories.length === 0) return { products, categories: null };
  const visible = new Set(categories.map((c) => c.name.toLowerCase()));
  return {
    products: products.filter((p) => !p.category || visible.has(p.category.trim().toLowerCase())),
    categories,
  };
}

function loadProducts() {
  if (!cachedRequest) {
    cachedRequest = loadCatalog().catch((error) => {
      cachedRequest = null; // allow a retry after a failure
      throw error;
    });
  }
  return cachedRequest;
}

export function useProducts() {
  const [state, setState] = useState({
    products: [],
    categories: null,
    loading: true,
    error: "",
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    loadProducts()
      .then(({ products, categories }) => {
        if (!cancelled) {
          setState({ products, categories, loading: false, error: "" });
        }
      })
      .catch((error) => {
        console.error("Products loading error:", error);
        if (!cancelled) {
          setState({
            products: [],
            categories: null,
            loading: false,
            error:
              "We couldn't load the products right now. Please try again.",
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true, error: "" }));
    setAttempt((n) => n + 1);
  }, []);

  return { ...state, retry };
}
