import { Link } from "react-router-dom";

import Highlight from "../../components/common/Highlight";
import {
  EditIcon,
  EyeIcon,
  EyeOffIcon,
  ImageIcon,
  TrashIcon,
  CopyIcon,
} from "../../components/common/Icons";
import { productEditPath } from "../../config/constants";
import { formatDay } from "../../utils/formatDate";
import { getImageUrl } from "../../utils/imageUrl";
import { categoryOf, completeness, isActive, productDate } from "./productFilters";

export function ProductThumb({ product, size = 48 }) {
  const url = getImageUrl(product.imageUrl);
  return (
    <span className="p-thumb" style={{ width: size, height: size }}>
      {url ? (
        <img
          src={url}
          alt=""
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      ) : null}
      <ImageIcon width={18} height={18} />
    </span>
  );
}

export function ScoreBar({ product }) {
  const { score, missing } = completeness(product);
  const tone = score === 100 ? "good" : score >= 60 ? "mid" : "low";
  return (
    <span
      className={`score score--${tone}`}
      title={missing.length ? `Missing: ${missing.join(", ")}` : "Saari details bhari hain"}
    >
      <span className="score-track">
        <span style={{ width: `${score}%` }} />
      </span>
      <small>{score}%</small>
    </span>
  );
}

const SORTABLE = {
  name: ["name-asc", "name-desc"],
  category: ["cat-asc", "cat-desc"],
  status: ["status-asc", "status-desc"],
  score: ["score-desc", "score-asc"],
  date: ["newest", "oldest"],
};

const DESC_SORTS = new Set(["newest", "name-desc", "cat-desc", "status-desc", "score-desc"]);

function SortHeader({ column, label, sort, onSort }) {
  const [first, second] = SORTABLE[column];
  const active = sort === first || sort === second;
  const next = sort === first ? second : first;
  return (
    <button
      type="button"
      className={`sort-th${active ? " active" : ""}`}
      onClick={() => onSort(next)}
      title="Sort"
    >
      {label}
      <span className="sort-arrow" aria-hidden="true">
        {active ? (DESC_SORTS.has(sort) ? "▼" : "▲") : "↕"}
      </span>
    </button>
  );
}

export default function ProductTable({
  products,
  loading,
  term,
  sort,
  onSort,
  selection,
  busyIds,
  showDate,
  onToggleActive,
  onDuplicate,
  onDelete,
}) {
  const pageIds = products.map((p) => p.id);
  const allChecked = pageIds.length > 0 && pageIds.every((id) => selection.isSelected(id));
  const someChecked = !allChecked && pageIds.some((id) => selection.isSelected(id));

  return (
    <div className="table-wrap">
      <table className="data-table product-table">
        <thead>
          <tr>
            <th className="col-check">
              <input
                type="checkbox"
                className="check"
                aria-label="Is page ke saare products select karein"
                checked={allChecked}
                ref={(el) => {
                  if (el) el.indeterminate = someChecked;
                }}
                onChange={(event) => selection.setMany(pageIds, event.target.checked)}
              />
            </th>
            <th>
              <SortHeader column="name" label="Product" sort={sort} onSort={onSort} />
            </th>
            <th>
              <SortHeader column="category" label="Category" sort={sort} onSort={onSort} />
            </th>
            <th>
              <SortHeader column="status" label="Status" sort={sort} onSort={onSort} />
            </th>
            <th>
              <SortHeader column="score" label="Details" sort={sort} onSort={onSort} />
            </th>
            {showDate && (
              <th>
                <SortHeader column="date" label="Date" sort={sort} onSort={onSort} />
              </th>
            )}
            <th className="col-actions">Actions</th>
          </tr>
        </thead>

        <tbody>
          {loading &&
            Array.from({ length: 6 }, (_, i) => (
              <tr key={i} className="skeleton-row">
                <td colSpan={showDate ? 7 : 6}>
                  <span className="skeleton" style={{ width: `${60 + ((i * 7) % 35)}%` }} />
                </td>
              </tr>
            ))}

          {!loading &&
            products.map((product) => {
              const active = isActive(product);
              const busy = busyIds.has(product.id);
              const checked = selection.isSelected(product.id);

              return (
                <tr key={product.id} className={checked ? "selected" : ""}>
                  <td className="col-check">
                    <input
                      type="checkbox"
                      className="check"
                      aria-label={`Select ${product.name}`}
                      checked={checked}
                      onChange={() => selection.toggle(product.id)}
                    />
                  </td>
                  <td>
                    <Link to={productEditPath(product.id)} className="p-cell">
                      <ProductThumb product={product} />
                      <span className="p-cell-text">
                        <strong>
                          <Highlight text={product.name} term={term} />
                        </strong>
                        {product.botanicalName && (
                          <em>
                            <Highlight text={product.botanicalName} term={term} />
                          </em>
                        )}
                        {product.slug && <small>/{product.slug}</small>}
                      </span>
                    </Link>
                  </td>
                  <td>
                    <span className="badge badge--plain badge--blue">{categoryOf(product)}</span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className={`status-toggle${active ? " on" : ""}`}
                      onClick={() => onToggleActive(product)}
                      disabled={busy}
                      title={active ? "Website se hide karein" : "Website par dikhayein"}
                    >
                      <span className={`badge ${active ? "badge--green" : "badge--gray"}`}>
                        {busy ? "Saving…" : active ? "Active" : "Inactive"}
                      </span>
                    </button>
                  </td>
                  <td>
                    <ScoreBar product={product} />
                  </td>
                  {showDate && <td className="cell-muted">{formatDay(productDate(product))}</td>}
                  <td className="col-actions">
                    <span className="row-actions">
                      <Link
                        to={productEditPath(product.id)}
                        className="icon-btn"
                        aria-label={`Edit ${product.name}`}
                        title="Edit"
                      >
                        <EditIcon width={17} height={17} />
                      </Link>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => onToggleActive(product)}
                        disabled={busy}
                        aria-label={active ? "Deactivate" : "Activate"}
                        title={active ? "Hide from website" : "Show on website"}
                      >
                        {active ? <EyeOffIcon width={17} height={17} /> : <EyeIcon width={17} height={17} />}
                      </button>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={() => onDuplicate(product)}
                        disabled={busy}
                        aria-label={`Duplicate ${product.name}`}
                        title="Duplicate (copy banayein)"
                      >
                        <CopyIcon width={17} height={17} />
                      </button>
                      <button
                        type="button"
                        className="icon-btn icon-btn--danger"
                        onClick={() => onDelete(product)}
                        disabled={busy}
                        aria-label={`Delete ${product.name}`}
                        title="Delete"
                      >
                        <TrashIcon width={17} height={17} />
                      </button>
                    </span>
                  </td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
}
