import { Link, useParams } from "react-router-dom";

import { useProducts } from "../hooks/useProducts";
import { getImageUrl } from "../utils/imageUrl";
import { CATEGORIES, productInCategory } from "../data/categories";
import "../assets/css/product-details.css";

const FIELD_LABELS = {
  botanicalName: "Botanical Name",
  botanical_name: "Botanical Name",
  cultivationAndHarvesting: "Cultivation & Harvesting",
  cultivationHarvesting: "Cultivation & Harvesting",
  cultivation_and_harvesting: "Cultivation & Harvesting",
  sourceAndComposition: "Source & Composition",
  sourceComposition: "Source & Composition",
  source_and_composition: "Source & Composition",
  chemicalProfile: "Chemical Profile",
  chemical_profile: "Chemical Profile",
  applications: "Applications",
  processing: "Processing",
};

// Fields shown in the header/description, or never useful to a visitor.
const HIDDEN_FIELDS = [
  "id",
  "imageName",
  "imageUrl",
  "image",
  "createdAt",
  "updatedAt",
  "createdDate",
  "updatedDate",
  "name",
  "category",
  "price",
  "description",
];

function formatLabel(key) {
  if (FIELD_LABELS[key]) return FIELD_LABELS[key];

  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function hasValue(value) {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim() !== "";
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "object") return Object.keys(value).length > 0;
  return true;
}

function displayValue(value) {
  if (value === null || value === undefined) return "";

  if (Array.isArray(value)) {
    return value
      .map((item) =>
        typeof item === "object" && item !== null
          ? JSON.stringify(item)
          : String(item)
      )
      .join(", ");
  }

  if (typeof value === "object") return JSON.stringify(value, null, 2);
  if (typeof value === "boolean") return value ? "Yes" : "No";

  return String(value);
}

export default function ProductDetails() {
  const { productId } = useParams();
  const { products, loading, error, retry } = useProducts();

  if (loading) {
    return (
      <main className="product-details-page">
        <div className="product-details-state" role="status">
          Loading product details...
        </div>
      </main>
    );
  }

  const product = products.find(
    (item) => String(item.id) === String(productId)
  );

  if (error || !product) {
    return (
      <main className="product-details-page">
        <div className="product-details-state">
          <h2>{error || "We couldn't find this product."}</h2>
          {error && (
            <p>
              <button
                type="button"
                className="herbal-retry"
                onClick={retry}
              >
                Try again
              </button>
            </p>
          )}
          <Link to="/our-products">← Back to Products</Link>
        </div>
      </main>
    );
  }

  const category = CATEGORIES.find((item) =>
    productInCategory(product, item)
  );
  const backPath = category?.path || "/our-products";
  const imageUrl = getImageUrl(product.imageName || product.imageUrl);

  const additionalFields = Object.entries(product).filter(
    ([key, value]) => !HIDDEN_FIELDS.includes(key) && hasValue(value)
  );

  return (
    <main className="product-details-page">
      <div className="product-details-container">
        <nav className="product-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          {category ? (
            <Link to={category.path}>{product.category}</Link>
          ) : (
            <span>{product.category}</span>
          )}
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <section className="product-details-image-section">
          {imageUrl ? (
            <img
              className="product-details-main-image"
              src={imageUrl}
              alt={product.name}
            />
          ) : (
            <div className="product-details-no-image">
              Product image not available
            </div>
          )}
        </section>

        <section className="product-details-content">
          {product.category && (
            <span className="product-details-category">
              {product.category}
            </span>
          )}

          <h1>{product.name}</h1>

          {hasValue(product.price) &&
            !Number.isNaN(Number(product.price)) && (
              <p className="product-details-price">
                ₹
                {Number(product.price).toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
            )}

          {hasValue(product.description) && (
            <section className="product-details-description">
              <h2>Product Description</h2>
              <p>{displayValue(product.description)}</p>
            </section>
          )}

          {additionalFields.length > 0 && (
            <section className="product-details-extra">
              <h2>Complete Product Information</h2>

              <div className="product-details-fields">
                {additionalFields.map(([key, value]) => (
                  <article className="product-details-field" key={key}>
                    <h3>{formatLabel(key)}</h3>
                    <div className="product-details-field-value">
                      {displayValue(value)}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <div className="product-details-actions">
            <Link to={backPath} className="product-back-link">
              ← Back to Products
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
