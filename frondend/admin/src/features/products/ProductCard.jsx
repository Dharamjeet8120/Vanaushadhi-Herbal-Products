import { getImageUrl } from "../../utils/imageUrl";

export default function ProductCard({ product, onEdit, onDelete }) {
  const imageUrl = getImageUrl(product.imageUrl);
  const isActive = product.active !== false;

  return (
    <article className="product-item">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={product.name || "Product image"}
          className="product-thumbnail"
          onError={(event) => {
            console.error(
              "Product image load nahi hui:",
              event.currentTarget.src
            );
            event.currentTarget.alt = "Product image load nahi hui";
          }}
        />
      ) : (
        <div className="no-product-image">Image available nahi hai</div>
      )}

      <h3>{product.name}</h3>
      {product.botanicalName && (
        <p>
          <em>{product.botanicalName}</em>
        </p>
      )}
      <p>Category: {product.category || "—"}</p>
      <p className={isActive ? "product-status" : "product-status product-status--off"}>
        {isActive ? "Active (website par dikh raha hai)" : "Inactive (website par hidden)"}
      </p>
      <p>{product.shortDescription || product.description}</p>

      <button
        type="button"
        className="product-btn product-btn--edit"
        onClick={() => onEdit(product)}
      >
        Edit
      </button>

      <button
        type="button"
        className="product-btn product-btn--delete"
        onClick={() => onDelete(product.id)}
      >
        Delete
      </button>
    </article>
  );
}
