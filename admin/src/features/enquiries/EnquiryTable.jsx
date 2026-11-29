import Highlight from "../../components/common/Highlight";
import { EyeIcon, MailIcon, TrashIcon } from "../../components/common/Icons";
import { timeAgo } from "../../utils/dateRange";
import { formatDay, formatTime } from "../../utils/formatDate";
import { initials } from "./enquiryFilters";
import StatusSelect from "./StatusSelect";

const SORTABLE = {
  name: ["name-asc", "name-desc"],
  date: ["newest", "oldest"],
  subject: ["subject-asc", "newest"],
  status: ["status", "newest"],
};

const DESC_SORTS = new Set(["newest", "name-desc", "cat-desc", "status-desc", "score-desc"]);

function SortHeader({ column, label, sort, onSort }) {
  const [first, second] = SORTABLE[column];
  const active = sort === first || (column !== "subject" && column !== "status" && sort === second);
  const next = sort === first ? second : first;
  return (
    <button type="button" className={`sort-th${active ? " active" : ""}`} onClick={() => onSort(next)}>
      {label}
      <span className="sort-arrow" aria-hidden="true">
        {active ? (DESC_SORTS.has(sort) ? "▼" : "▲") : "↕"}
      </span>
    </button>
  );
}

export default function EnquiryTable({
  enquiries,
  startIndex = 0,
  loading,
  term,
  sort,
  onSort,
  selection,
  busyIds,
  onStatusChange,
  onOpen,
  onDelete,
}) {
  const pageIds = enquiries.map((e) => e.id);
  const allChecked = pageIds.length > 0 && pageIds.every((id) => selection.isSelected(id));
  const someChecked = !allChecked && pageIds.some((id) => selection.isSelected(id));

  return (
    <div className="table-wrap">
      <table className="data-table enquiry-table">
        <thead>
          <tr>
            <th className="col-check">
              <input
                type="checkbox"
                className="check"
                aria-label="Is page ki saari enquiries select karein"
                checked={allChecked}
                ref={(el) => {
                  if (el) el.indeterminate = someChecked;
                }}
                onChange={(event) => selection.setMany(pageIds, event.target.checked)}
              />
            </th>
            <th style={{ width: 44 }}>#</th>
            <th>
              <SortHeader column="name" label="Customer" sort={sort} onSort={onSort} />
            </th>
            <th>Phone</th>
            <th>
              <SortHeader column="subject" label="Subject & message" sort={sort} onSort={onSort} />
            </th>
            <th>
              <SortHeader column="status" label="Status" sort={sort} onSort={onSort} />
            </th>
            <th>
              <SortHeader column="date" label="Received" sort={sort} onSort={onSort} />
            </th>
            <th className="col-actions">Actions</th>
          </tr>
        </thead>

        <tbody>
          {loading &&
            Array.from({ length: 6 }, (_, i) => (
              <tr key={i} className="skeleton-row">
                <td colSpan={8}>
                  <span className="skeleton" style={{ width: `${55 + ((i * 9) % 40)}%` }} />
                </td>
              </tr>
            ))}

          {!loading &&
            enquiries.map((item, index) => {
              const unseen = (item.status || "NEW") === "NEW";
              const checked = selection.isSelected(item.id);

              return (
                <tr
                  key={item.id ?? index}
                  className={`enq-row${checked ? " selected" : ""}${unseen ? " unseen" : ""}`}
                  onClick={(event) => {
                    if (event.target.closest("button, a, input, label")) return;
                    onOpen(item);
                  }}
                >
                  <td className="col-check">
                    <input
                      type="checkbox"
                      className="check"
                      checked={checked}
                      onChange={() => selection.toggle(item.id)}
                      aria-label={`Select enquiry from ${item.name || "customer"}`}
                    />
                  </td>
                  <td className="cell-muted">{startIndex + index + 1}</td>
                  <td>
                    <span className="enq-person">
                      <span className="enq-avatar">{initials(item.name)}</span>
                      <span className="enq-person-text">
                        <strong>
                          <Highlight text={item.name || "—"} term={term} />
                          {unseen && <span className="new-dot" title="New" />}
                        </strong>
                        {item.email ? (
                          <a href={`mailto:${item.email}`}>
                            <Highlight text={item.email} term={term} />
                          </a>
                        ) : (
                          <small>No email</small>
                        )}
                      </span>
                    </span>
                  </td>
                  <td className="enq-phone">
                    {item.phone ? (
                      <a href={`tel:${item.phone}`}>
                        <Highlight text={item.phone} term={term} />
                      </a>
                    ) : (
                      <span className="cell-muted">—</span>
                    )}
                  </td>
                  <td className="enq-msg-cell">
                    <strong className="enq-subject">
                      <Highlight text={item.subject || "(No subject)"} term={term} />
                    </strong>
                    <span className="enq-message">
                      <Highlight text={item.message || ""} term={term} />
                    </span>
                    {item.productName && (
                      <span className="enq-product">
                        Product: <Highlight text={item.productName} term={term} />
                      </span>
                    )}
                  </td>
                  <td>
                    <StatusSelect
                      value={item.status}
                      disabled={busyIds.has(item.id)}
                      onChange={(status) => onStatusChange(item, status)}
                    />
                  </td>
                  <td className="enq-date">
                    <strong>{formatDay(item.createdAt)}</strong>
                    <small>
                      {formatTime(item.createdAt)}
                      {item.createdAt ? ` · ${timeAgo(item.createdAt)}` : ""}
                    </small>
                  </td>
                  <td className="col-actions">
                    <span className="row-actions">
                      <button type="button" className="icon-btn" onClick={() => onOpen(item)} title="View" aria-label="View enquiry">
                        <EyeIcon width={17} height={17} />
                      </button>
                      {item.email && (
                        <a
                          className="icon-btn"
                          href={`mailto:${item.email}?subject=${encodeURIComponent(`Re: ${item.subject || "Your enquiry"}`)}`}
                          title="Reply by email"
                          aria-label="Reply by email"
                        >
                          <MailIcon width={17} height={17} />
                        </a>
                      )}
                      <button
                        type="button"
                        className="icon-btn icon-btn--danger"
                        onClick={() => onDelete(item)}
                        title="Delete"
                        aria-label="Delete enquiry"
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
