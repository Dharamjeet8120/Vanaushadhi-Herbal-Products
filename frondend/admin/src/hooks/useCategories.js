import { useCallback, useEffect, useState } from "react";

import { PRODUCT_CATEGORIES } from "../config/constants";
import { fetchCategories } from "../services/categoryService";

// Backend se categories. Backend purana ho / fail ho to default naam (fallback) milte hain.
const FALLBACK = PRODUCT_CATEGORIES.map((name, i) => ({
  id: `fallback-${i}`,
  name,
  active: true,
  productCount: 0,
  activeProductCount: 0,
  sortOrder: i + 1,
}));

export default function useCategories() {
  const [state, setState] = useState({ categories: [], loading: true, error: "" });
  const [key, setKey] = useState(0);

  useEffect(() => {
    let ignore = false;
    fetchCategories()
      .then((categories) => {
        if (!ignore) setState({ categories, loading: false, error: "" });
      })
      .catch((err) => {
        console.error("Categories load error:", err);
        if (!ignore) {
          setState({ categories: FALLBACK, loading: false, error: "Categories load nahi hui." });
        }
      });
    return () => {
      ignore = true;
    };
  }, [key]);

  const reload = useCallback(() => setKey((k) => k + 1), []);
  return { ...state, reload };
}
