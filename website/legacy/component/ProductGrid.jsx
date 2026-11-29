import ProductCard from "./ProductCard";

// Shared loading / error / empty / grid states for any product list.
export default function ProductGrid({
  products,
  loading,
  error,
  onRetry,
  emptyMessage = "No products found in this section yet.",
}) {
  if (loading) {
    return (
      <p className="herbal-state-message" role="status">
        Loading products...
      </p>
    );
  }

  if (error) {
    return (
      <div className="herbal-state-message herbal-error" role="alert">
        <p>{error}</p>
        {onRetry && (
          <button
            type="button"
            className="herbal-retry"
            onClick={onRetry}
          >
            Try again
          </button>
        )}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="herbal-empty-state">
        <h3>No Products Found</h3>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="herbal-product-grid">
      {products.map((product) => (
        <ProductCard product={product} key={product.id} />
      ))}
    </div>
  );
}
