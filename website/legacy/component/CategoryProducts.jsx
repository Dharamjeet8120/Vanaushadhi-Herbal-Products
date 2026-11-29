import { useParams } from "react-router-dom";

import { useProducts } from "../hooks/useProducts";
import { slugify, titleFromSlug } from "../utils/slug";
import {
  productInCategory,
  productMatchesSlug,
  isKnownItem,
} from "../data/categories";
import ProductGrid from "./ProductGrid";
import "../assets/css/herbal-products.css";

export default function CategoryProducts({ category }) {
  const { productSlug } = useParams();
  const { products, loading, error, retry } = useProducts();

  const inCategory = products.filter((product) =>
    productInCategory(product, category)
  );

  const isOther =
    Boolean(category.otherLabel) &&
    productSlug === slugify(category.otherLabel);

  let visible = inCategory;
  let pageTitle = category.label;

  if (isOther) {
    visible = inCategory.filter(
      (product) => !isKnownItem(product, category)
    );
    pageTitle = category.otherTitle || category.otherLabel;
  } else if (productSlug) {
    visible = inCategory.filter((product) =>
      productMatchesSlug(product, productSlug)
    );
    pageTitle = titleFromSlug(productSlug);
  }

  return (
    <main className="herbal-products-page">
      <section className="herbal-products-hero">
        <p className="herbal-eyebrow">OUR PRODUCT RANGE</p>
        <h1>{pageTitle}</h1>
        <p>{category.summary}</p>
      </section>

      <section className="herbal-products-section">
        <div className="herbal-products-heading">
          <div>
            <h2>{pageTitle}</h2>
            <p>Discover our {category.label.toLowerCase()} collection.</p>
          </div>

          {!loading && !error && (
            <span className="herbal-product-count">
              {visible.length}{" "}
              {visible.length === 1 ? "Product" : "Products"}
            </span>
          )}
        </div>

        <ProductGrid
          products={visible}
          loading={loading}
          error={error}
          onRetry={retry}
          emptyMessage="We don't have products listed in this section right now. Please check back soon or send us an enquiry."
        />
      </section>
    </main>
  );
}
