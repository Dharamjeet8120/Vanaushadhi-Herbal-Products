import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsLeftIcon,
  ChevronsRightIcon,
} from "./Icons";

// 1 … 4 5 [6] 7 8 … 20 jaisa compact page list
function pageNumbers(current, total) {
  const pages = new Set([1, total, current - 1, current, current + 1]);
  if (current <= 3) [2, 3, 4].forEach((n) => pages.add(n));
  if (current >= total - 2) [total - 1, total - 2, total - 3].forEach((n) => pages.add(n));

  const sorted = [...pages].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const result = [];
  sorted.forEach((n, i) => {
    if (i > 0 && n - sorted[i - 1] > 1) result.push(`gap-${n}`);
    result.push(n);
  });
  return result;
}

export default function Pagination({
  page,
  totalPages,
  total,
  startIndex,
  pageSize,
  pageSizeOptions,
  onPageChange,
  onPageSizeChange,
  itemLabel = "items",
}) {
  if (total === 0) return null;

  const from = startIndex + 1;
  const to = Math.min(startIndex + pageSize, total);

  function handleJump(event) {
    event.preventDefault();
    const value = Number(new FormData(event.currentTarget).get("jump"));
    if (value >= 1 && value <= totalPages) onPageChange(value);
    event.currentTarget.reset();
  }

  return (
    <nav className="pager" aria-label="Pagination">
      <div className="pager-left">
        <p className="pager-info">
          Showing <strong>{from}</strong>–<strong>{to}</strong> of{" "}
          <strong>{total}</strong> {itemLabel}
        </p>

        <label className="pager-size">
          Rows
          <select
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="pager-buttons">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={page <= 1}
          aria-label="First page"
          title="First page"
        >
          <ChevronsLeftIcon width={16} height={16} />
        </button>
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Previous page"
          title="Previous page"
        >
          <ChevronLeftIcon width={16} height={16} />
        </button>

        {pageNumbers(page, totalPages).map((item) =>
          typeof item === "string" ? (
            <span key={item} className="pager-gap">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              className={item === page ? "active" : ""}
              aria-current={item === page ? "page" : undefined}
              onClick={() => onPageChange(item)}
            >
              {item}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Next page"
          title="Next page"
        >
          <ChevronRightIcon width={16} height={16} />
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={page >= totalPages}
          aria-label="Last page"
          title="Last page"
        >
          <ChevronsRightIcon width={16} height={16} />
        </button>

        {totalPages > 5 && (
          <form className="pager-jump" onSubmit={handleJump}>
            <label>
              Go to
              <input
                name="jump"
                type="number"
                min={1}
                max={totalPages}
                placeholder={String(page)}
              />
            </label>
          </form>
        )}
      </div>
    </nav>
  );
}
