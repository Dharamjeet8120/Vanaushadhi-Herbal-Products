import { Link } from "react-router-dom";
import { getImageUrl } from "../utils/imageUrl";

export default function ProductCard({ product }) {
  const imageUrl = getImageUrl(product.imageName || product.imageUrl);
  const hasPrice =
    product.price !== null &&
    product.price !== undefined &&
    product.price !== "" &&
    !Number.isNaN(Number(product.price));

  return (
    <article className="herbal-product-card">
      <div className="herbal-product-image">
        {imageUrl ? (
          <img src={imageUrl} alt={product.name} loading="lazy" />
        ) : (
          <div className="herbal-no-image">Image Coming Soon</div>
        )}
      </div>

      <div className="herbal-product-info">
        {product.category && (
          <span className="herbal-product-category">
            {product.category}
          </span>
        )}

        <h3>{product.name}</h3>

        {product.botanicalName && (
          <p className="herbal-botanical-name">{product.botanicalName}</p>
        )}

        <p className="herbal-product-description">
          {product.description ||
            "Quality natural product from our collection."}
        </p>

        {hasPrice && (
          <div className="herbal-product-bottom">
            <span className="herbal-product-price">
              ₹
              {Number(product.price).toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>
        )}
      </div>

      <div className="herbal-product-action">
        <Link
          to={`/product/${product.id}`}
          className="herbal-view-details"
          aria-label={`View full details of ${product.name}`}
        >
          View Full Details
          <span aria-hidden="true"> →</span>
        </Link>
      </div>
    </article>
  );
}
