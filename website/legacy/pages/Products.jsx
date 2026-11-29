import { Link, useSearchParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { CATEGORIES } from "../data/categories";
import ProductGrid from "../component/ProductGrid";
import "../assets/css/herbal-products.css";
import "../assets/css/pages.css";

function matchesQuery(product, term) {
  return [
    product.name,
    product.botanicalName,
    product.category,
    product.description,
  ]
    .filter(Boolean)
    .some((value) => String(value).toLowerCase().includes(term));
}

export default function Products() {
  const [searchParams] = useSearchParams();
  const query = (searchParams.get("q") || "").trim();
  const { products, loading, error, retry } = useProducts();

  const results = query
    ? products.filter((product) =>
        matchesQuery(product, query.toLowerCase())
      )
    : [];

  return (
    <main className="herbal-products-page">
      <section className="herbal-products-hero">
        <p className="herbal-eyebrow">OUR PRODUCT RANGE</p>
        <h1>{query ? `Results for “${query}”` : "Our Products"}</h1>
        <p>
          {query
            ? "Products matching your search."
            : "Choose a category to browse our natural and Ayurvedic products."}
        </p>
      </section>

      <section className="herbal-products-section">
        {query ? (
          <>
            {!loading && !error && (
              <div className="herbal-products-heading">
                <div>
                  <h2>Search results</h2>
                  <p>
                    <Link to="/our-products">Clear search</Link>
                  </p>
                </div>
                <span className="herbal-product-count">
                  {results.length}{" "}
                  {results.length === 1 ? "Product" : "Products"}
                </span>
              </div>
            )}

            <ProductGrid
              products={results}
              loading={loading}
              error={error}
              onRetry={retry}
              emptyMessage="Nothing matched your search. Try a different word, or browse by category."
            />
          </>
        ) : (
          <div className="category-grid">
            {CATEGORIES.map((category) => (
              <Link
                to={category.path}
                className="category-card"
                key={category.path}
              >
                <h3>{category.label}</h3>
                <p>{category.summary}</p>
                <span className="category-card-link">
                  Browse <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
