import { Link } from "react-router-dom";

import Highlight from "../../components/common/Highlight";
import { EditIcon, EyeIcon, EyeOffIcon, ImageIcon, TrashIcon, CopyIcon } from "../../components/common/Icons";
import { productEditPath } from "../../config/constants";
import { getImageUrl } from "../../utils/imageUrl";
import { ScoreBar } from "./ProductTable";
import { categoryOf, isActive } from "./productFilters";

export default function ProductGrid({
  products,
  loading,
  term,
  selection,
  busyIds,
  onToggleActive,
  onDuplicate,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="p-grid">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="p-card p-card--loading">
            <span className="p-card-media skeleton" />
            <span className="skeleton" style={{ width: "70%", margin: "14px" }} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="p-grid">
      {products.map((product) => {
        const active = isActive(product);
        const busy = busyIds.has(product.id);
        const checked = selection.isSelected(product.id);
        const url = getImageUrl(product.imageUrl);

        return (
          <article key={product.id} className={`p-card${checked ? " selected" : ""}`}>
            <div className="p-card-media">
              {url ? (
                <img src={url} alt={product.name} loading="lazy" />
              ) : (
                <span className="p-card-noimg">
                  <ImageIcon width={28} height={28} />
                  No image
                </span>
              )}
              <label className="p-card-check">
                <input
                  type="checkbox"
                  className="check"
                  checked={checked}
                  onChange={() => selection.toggle(product.id)}
                  aria-label={`Select ${product.name}`}
                />
              </label>
              <span className={`badge p-card-status ${active ? "badge--green" : "badge--gray"}`}>
                {active ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="p-card-body">
              <span className="p-card-cat">{categoryOf(product)}</span>
              <Link to={productEditPath(product.id)} className="p-card-title">
                <Highlight text={product.name} term={term} />
              </Link>
              {product.botanicalName && (
                <em className="p-card-bot">
                  <Highlight text={product.botanicalName} term={term} />
                </em>
              )}
              <ScoreBar product={product} />
            </div>

            <div className="p-card-actions">
              <Link to={productEditPath(product.id)} className="btn btn--ghost btn--sm">
                <EditIcon width={15} height={15} /> Edit
              </Link>
              <button
                type="button"
                className="icon-btn"
                onClick={() => onToggleActive(product)}
                disabled={busy}
                title={active ? "Hide from website" : "Show on website"}
                aria-label={active ? "Deactivate" : "Activate"}
              >
                {active ? <EyeOffIcon width={17} height={17} /> : <EyeIcon width={17} height={17} />}
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => onDuplicate(product)}
                disabled={busy}
                title="Duplicate"
                aria-label={`Duplicate ${product.name}`}
              >
                <CopyIcon width={17} height={17} />
              </button>
              <button
                type="button"
                className="icon-btn icon-btn--danger"
                onClick={() => onDelete(product)}
                disabled={busy}
                title="Delete"
                aria-label={`Delete ${product.name}`}
              >
                <TrashIcon width={17} height={17} />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
