import { useCallback, useEffect, useState } from "react";
import { fetchProducts } from "../services/productService";

// One shared request: the list page, the details page and search all
// reuse it instead of re-downloading every product on each navigation.
let cachedRequest = null;

function loadProducts() {
  if (!cachedRequest) {
    cachedRequest = fetchProducts().catch((error) => {
      cachedRequest = null; // allow a retry after a failure
      throw error;
    });
  }
  return cachedRequest;
}

export function useProducts() {
  const [state, setState] = useState({
    products: [],
    loading: true,
    error: "",
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    loadProducts()
      .then((products) => {
        if (!cancelled) {
          setState({ products, loading: false, error: "" });
        }
      })
      .catch((error) => {
        console.error("Products loading error:", error);
        if (!cancelled) {
          setState({
            products: [],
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
