import { useCallback, useEffect, useMemo, useState } from "react";

import EmptyState from "../components/common/EmptyState";
import {
  CalendarIcon,
  CloseIcon,
  DownloadIcon,
  FilterIcon,
  InboxIcon,
  MessageIcon,
  RefreshIcon,
  SearchIcon,
  SparkIcon,
  TrashIcon,
} from "../components/common/Icons";
import Pagination from "../components/common/Pagination";
import { useConfirm, useToast } from "../components/feedback/context";
import { PAGE_SIZES } from "../config/constants";
import EnquiryDrawer from "../features/enquiries/EnquiryDrawer";
import EnquiryTable from "../features/enquiries/EnquiryTable";
import {
  CONTACT_OPTIONS,
  ENQUIRY_QUERY_DEFAULTS,
  ENQUIRY_SEARCH_IN,
  ENQUIRY_SORTS,
  toApiParams,
} from "../features/enquiries/enquiryFilters";
import useQueryState from "../hooks/useQueryState";
import useSelection from "../hooks/useSelection";
import {
  ENQUIRY_STATUSES,
  bulkEnquiries,
  deleteEnquiry,
  exportEnquiries,
  fetchEnquiryStats,
  fetchEnquirySubjects,
  searchEnquiries,
  statusMeta,
  updateEnquiry,
} from "../services/enquiryService";
import { getApiError } from "../utils/apiError";
import { downloadCsv, todayStamp } from "../utils/csv";
import { DATE_PRESETS, presetLabel } from "../utils/dateRange";
import { formatDate } from "../utils/formatDate";
import "../styles/list-tools.css";
import "../styles/enquiries.css";

function loadErrorMessage(err) {
  const status = err.response?.status;
  if (status === 401 || status === 403) {
    return "Login session expire ho gaya hai ya access nahi mila. Dobara login karein.";
  }
  if (status === 404 || status === 405) {
    return "Enquiry search API nahi mili. Backend ka naya version (GET /api/enquiries/admin/search) chalayein.";
  }
  return getApiError(err, "Enquiries load nahi ho paayi. Backend connection check karein.");
}

const CSV_COLUMNS = [
  { label: "ID", value: (e) => e.id },
  { label: "Status", value: (e) => statusMeta(e.status).label },
  { label: "Name", value: (e) => e.name },
  { label: "Email", value: (e) => e.email },
  { label: "Phone", value: (e) => e.phone },
  { label: "Subject", value: (e) => e.subject },
  { label: "Product", value: (e) => e.productName },
  { label: "Message", value: (e) => e.message },
  { label: "Notes", value: (e) => e.adminNotes },
  { label: "Received", value: (e) => formatDate(e.createdAt) },
];

const QUICK_DATES = ["", "today", "7d", "30d", "month"];
const EMPTY_PAGE = { content: [], page: 1, size: 25, totalElements: 0, totalPages: 1 };

export default function EnquiriesPage() {
  const toast = useToast();
  const confirm = useConfirm();

  const [query, setQuery, resetQuery] = useQueryState(ENQUIRY_QUERY_DEFAULTS);
  const [searchText, setSearchText] = useState(query.q);
  const [panelOpen, setPanelOpen] = useState(false);
  const [openId, setOpenId] = useState(null);
  const [busyIds, setBusyIds] = useState(() => new Set());
  const [bulkBusy, setBulkBusy] = useState(false);

  // `key` = kis request ka data hai; current key se alag ho to "loading"
  const [result, setResult] = useState({ key: "", data: EMPTY_PAGE, error: "" });
  const [stats, setStats] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [reloadKey, setReloadKey] = useState(0);

  const apiParams = useMemo(() => toApiParams(query), [query]);
  const paramsKey = JSON.stringify(apiParams);

  // Search box: typing ruk jaane ke 350ms baad URL / server
  useEffect(() => {
    if (searchText === query.q) return undefined;
    const t = setTimeout(() => setQuery({ q: searchText }), 350);
    return () => clearTimeout(t);
  }, [searchText, query.q, setQuery]);

  // Back button / chip remove se q badle to input bhi badle
  const [lastQ, setLastQ] = useState(query.q);
  if (lastQ !== query.q) {
    setLastQ(query.q);
    setSearchText(query.q);
  }

  // Page data (server se)
  const requestKey = `${paramsKey}|${reloadKey}`;
  useEffect(() => {
    let ignore = false;
    searchEnquiries(JSON.parse(paramsKey))
      .then((data) => {
        if (!ignore) setResult({ key: requestKey, data: { ...EMPTY_PAGE, ...data }, error: "" });
      })
      .catch((err) => {
        console.error("Enquiry search error:", err);
        if (!ignore) setResult({ key: requestKey, data: EMPTY_PAGE, error: loadErrorMessage(err) });
      });
    return () => {
      ignore = true;
    };
  }, [paramsKey, requestKey]);

  // Stats + subjects (tabs / filter dropdown)
  useEffect(() => {
    let ignore = false;
    Promise.allSettled([fetchEnquiryStats(), fetchEnquirySubjects()]).then(([s, subj]) => {
      if (ignore) return;
      if (s.status === "fulfilled") setStats(s.value);
      if (subj.status === "fulfilled") setSubjects(subj.value);
    });
    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const reload = useCallback(() => setReloadKey((k) => k + 1), []);

  const { data, error } = result;
  const loading = result.key !== requestKey;
  const items = data.content;
  const pageIds = useMemo(() => items.map((e) => e.id), [items]);
  const selection = useSelection(pageIds);

  // ---------- Chips ----------
  const chips = [];
  if (query.q) {
    const where = query.in !== "all" ? ` in ${ENQUIRY_SEARCH_IN.find((o) => o.value === query.in)?.label}` : "";
    chips.push({ key: "q", label: `Search${where}`, value: query.q, clear: { q: "", in: "all" } });
  }
  if (query.status) chips.push({ key: "status", label: "Status", value: statusMeta(query.status).label, clear: { status: "" } });
  if (query.date) {
    const value = query.date === "custom" ? `${query.from || "…"} → ${query.to || "…"}` : presetLabel(query.date);
    chips.push({ key: "date", label: "Date", value, clear: { date: "", from: "", to: "" } });
  }
  if (query.subject) chips.push({ key: "subject", label: "Subject", value: query.subject, clear: { subject: "" } });
  if (query.contact) {
    chips.push({ key: "contact", label: "Contact", value: CONTACT_OPTIONS.find((o) => o.value === query.contact)?.label, clear: { contact: "" } });
  }
  const advancedCount = chips.filter((c) => ["subject", "contact"].includes(c.key)).length;

  function clearAll() {
    resetQuery(["size", "sort"]);
  }

  // ---------- Single actions ----------
  function markBusy(id, value) {
    setBusyIds((prev) => {
      const next = new Set(prev);
      if (value) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  // Server ka jawab aate hi list mein wahi row badal do (poora reload nahi)
  function patchRow(updated) {
    setResult((r) => ({
      ...r,
      data: { ...r.data, content: r.data.content.map((e) => (e.id === updated.id ? updated : e)) },
    }));
  }

  async function handleStatusChange(item, status) {
    markBusy(item.id, true);
    try {
      const updated = await updateEnquiry(item.id, { status });
      patchRow(updated);
      toast.success(`Status: ${statusMeta(status).label}`);
      fetchEnquiryStats().then(setStats).catch(() => {});
    } catch (err) {
      toast.error(getApiError(err, "Status update nahi hua."));
    } finally {
      markBusy(item.id, false);
    }
  }

  async function handleSaveNotes(item, notes) {
    markBusy(item.id, true);
    try {
      const updated = await updateEnquiry(item.id, { adminNotes: notes });
      patchRow(updated);
      toast.success("Notes save ho gaye.");
    } catch (err) {
      toast.error(getApiError(err, "Notes save nahi hue."));
    } finally {
      markBusy(item.id, false);
    }
  }

  async function handleDelete(item) {
    const ok = await confirm({
      title: "Enquiry delete karein?",
      message: `${item.name || "Customer"} ki enquiry hamesha ke liye delete ho jayegi.`,
      confirmLabel: "Delete",
      tone: "danger",
    });
    if (!ok) return;
    try {
      await deleteEnquiry(item.id);
      toast.success("Enquiry delete ho gayi.");
      if (openId === item.id) setOpenId(null);
      reload();
    } catch (err) {
      toast.error(getApiError(err, "Enquiry delete nahi hui."));
    }
  }

  // ---------- Bulk ----------
  async function runBulk(action, value, label) {
    setBulkBusy(true);
    try {
      const res = await bulkEnquiries([...selection.selected], action, value);
      toast.success(`${res?.updated ?? selection.count} enquiries ${label}.`);
    } catch (err) {
      toast.error(getApiError(err, "Bulk action fail hua."));
    } finally {
      setBulkBusy(false);
      selection.clear();
      reload();
    }
  }

  async function bulkDelete() {
    const ok = await confirm({
      title: `${selection.count} enquiries delete karein?`,
      message: "Select ki gayi saari enquiries hamesha ke liye delete ho jayengi.",
      confirmLabel: "Delete all",
      tone: "danger",
    });
    if (ok) runBulk("delete", null, "delete ho gayi");
  }

  async function exportAll() {
    try {
      toast.info("Export taiyaar ho raha hai…");
      const rows = await exportEnquiries(apiParams);
      downloadCsv(`enquiries-${todayStamp()}.csv`, CSV_COLUMNS, rows);
      toast.success(`${rows.length} enquiries CSV mein export hui.`);
    } catch (err) {
      toast.error(getApiError(err, "Export nahi hua."));
    }
  }

  function exportSelected() {
    const rows = items.filter((e) => selection.isSelected(e.id));
    downloadCsv(`enquiries-selected-${todayStamp()}.csv`, CSV_COLUMNS, rows);
    toast.info(`${rows.length} enquiries export hui.`);
  }

  // ---------- Drawer ----------
  const openIndex = items.findIndex((e) => e.id === openId);
  const openEnquiry = openIndex >= 0 ? items[openIndex] : null;

  const totalAll = stats?.total ?? null;
  const byStatus = stats?.byStatus || {};
  const show = (value) => (value === null || value === undefined ? "…" : value);

  const statCard = (key, label, value, Icon, tone, patch, isActive) => (
    <button key={key} type="button" className={`stat${isActive ? " active" : ""}`} onClick={() => setQuery(patch)}>
      <span className={`stat-icon${tone ? ` stat-icon--${tone}` : ""}`}>
        <Icon width={20} height={20} />
      </span>
      <span className="stat-body">
        <span>{label}</span>
        <strong>{show(value)}</strong>
      </span>
    </button>
  );

  return (
    <div className="enquiry-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Enquiries</p>
          <h1>Customer Enquiries</h1>
          <p className="page-subtitle">Website se aayi enquiries — status track karein, notes likhein, reply aur export karein.</p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn--ghost" onClick={reload} disabled={loading}>
            <RefreshIcon width={16} height={16} /> {loading ? "Loading…" : "Refresh"}
          </button>
          <button type="button" className="btn btn--primary" onClick={exportAll} disabled={!data.totalElements}>
            <DownloadIcon width={16} height={16} /> Export CSV
          </button>
        </div>
      </header>

      <section className="stats" aria-label="Enquiry summary">
        {statCard("total", "Total enquiries", totalAll, InboxIcon, "", { status: "", date: "", from: "", to: "" }, !query.status && !query.date)}
        {statCard("new", "New (follow-up pending)", stats ? byStatus.NEW ?? 0 : null, SparkIcon, "amber", { status: query.status === "NEW" ? "" : "NEW" }, query.status === "NEW")}
        {statCard("today", "Today", stats?.today, CalendarIcon, "blue", { date: query.date === "today" ? "" : "today", from: "", to: "" }, query.date === "today")}
        {statCard("week", "Last 7 days", stats?.week, CalendarIcon, "gray", { date: query.date === "7d" ? "" : "7d", from: "", to: "" }, query.date === "7d")}
        {statCard("month", "This month", stats?.month, MessageIcon, "", { date: query.date === "month" ? "" : "month", from: "", to: "" }, query.date === "month")}
      </section>

      {error && (
        <div className="alert" role="alert">
          <p>{error}</p>
          <button type="button" className="btn btn--ghost btn--sm" onClick={reload}>Try again</button>
        </div>
      )}

      <section className="list-card">
        {/* Status tabs */}
        <div className="status-tabs" role="tablist" aria-label="Status">
          <button type="button" role="tab" aria-selected={!query.status} className={!query.status ? "active" : ""} onClick={() => setQuery({ status: "" })}>
            All <small>{show(totalAll)}</small>
          </button>
          {ENQUIRY_STATUSES.map((s) => (
            <button
              type="button"
              role="tab"
              key={s.value}
              aria-selected={query.status === s.value}
              className={`tab--${s.tone}${query.status === s.value ? " active" : ""}`}
              onClick={() => setQuery({ status: s.value })}
            >
              <span className="tab-dot" />
              {s.label} <small>{stats ? byStatus[s.value] ?? 0 : "…"}</small>
            </button>
          ))}
        </div>

        <div className="toolbar">
          <label className="search-box">
            <SearchIcon width={18} height={18} />
            <input
              type="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search name, email, phone, product, message…"
              aria-label="Search enquiries"
            />
            {searchText && (
              <button type="button" className="search-clear" aria-label="Clear search" onClick={() => { setSearchText(""); setQuery({ q: "" }); }}>
                <CloseIcon width={12} height={12} />
              </button>
            )}
            <select value={query.in} onChange={(event) => setQuery({ in: event.target.value })} aria-label="Search in">
              {ENQUIRY_SEARCH_IN.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </label>

          <button
            type="button"
            className={`btn btn--ghost filter-toggle${panelOpen || advancedCount ? " active" : ""}`}
            onClick={() => setPanelOpen((v) => !v)}
            aria-expanded={panelOpen}
          >
            <FilterIcon width={16} height={16} /> Filters
            {advancedCount > 0 && <span className="filter-count">{advancedCount}</span>}
          </button>

          <select className="toolbar-select" value={query.sort} onChange={(event) => setQuery({ sort: event.target.value })} aria-label="Sort by">
            {ENQUIRY_SORTS.map((o) => (
              <option key={o.value} value={o.value}>Sort: {o.label}</option>
            ))}
          </select>
        </div>

        <div className="quick-dates" role="group" aria-label="Date range">
          <CalendarIcon width={16} height={16} />
          {QUICK_DATES.map((value) => (
            <button
              type="button"
              key={value || "all"}
              className={`pill${query.date === value ? " active" : ""}`}
              onClick={() => setQuery({ date: value, from: "", to: "" })}
            >
              {presetLabel(value)}
            </button>
          ))}
          <button type="button" className={`pill${query.date === "custom" ? " active" : ""}`} onClick={() => setQuery({ date: "custom" })}>
            Custom
          </button>
          {query.date === "custom" && (
            <span className="date-pair quick-custom">
              <input type="date" value={query.from} max={query.to || undefined} onChange={(e) => setQuery({ from: e.target.value })} aria-label="From date" />
              <input type="date" value={query.to} min={query.from || undefined} onChange={(e) => setQuery({ to: e.target.value })} aria-label="To date" />
            </span>
          )}
        </div>

        {panelOpen && (
          <div className="filter-panel">
            <label className="filter-field">
              <span>Subject</span>
              <select value={query.subject} onChange={(event) => setQuery({ subject: event.target.value })}>
                <option value="">All subjects</option>
                {subjects.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name} ({s.count})
                  </option>
                ))}
              </select>
            </label>

            <label className="filter-field">
              <span>Contact details</span>
              <select value={query.contact} onChange={(event) => setQuery({ contact: event.target.value })}>
                {CONTACT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </label>

            <label className="filter-field">
              <span>Date preset</span>
              <select value={query.date} onChange={(event) => setQuery({ date: event.target.value, from: "", to: "" })}>
                {DATE_PRESETS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </label>

            <div className="filter-panel-foot">
              <button type="button" className="btn btn--ghost btn--sm" onClick={clearAll} disabled={chips.length === 0}>
                Reset all
              </button>
              <button type="button" className="btn btn--primary btn--sm" onClick={() => setPanelOpen(false)}>
                Show {data.totalElements} result{data.totalElements === 1 ? "" : "s"}
              </button>
            </div>
          </div>
        )}

        {chips.length > 0 && (
          <div className="chip-row">
            <span className="chip-row-label">Active filters:</span>
            {chips.map((chip) => (
              <span key={chip.key} className="chip">
                {chip.label}: <b>{chip.value}</b>
                <button type="button" aria-label={`Remove ${chip.label} filter`} onClick={() => setQuery(chip.clear)}>
                  <CloseIcon width={12} height={12} />
                </button>
              </span>
            ))}
            <button type="button" className="link-btn" onClick={clearAll}>Clear all</button>
          </div>
        )}

        <div className="results-meta">
          {selection.count > 0 ? (
            <div className="bulk-bar">
              <span>{selection.count} selected</span>
              <select
                className="bulk-select"
                value=""
                disabled={bulkBusy}
                onChange={(event) => {
                  const value = event.target.value;
                  if (value) runBulk("status", value, `"${statusMeta(value).label}" mark ho gayi`);
                }}
                aria-label="Change status"
              >
                <option value="">Mark as…</option>
                {ENQUIRY_STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
              <button type="button" className="btn btn--ghost btn--sm" onClick={exportSelected}>
                <DownloadIcon width={15} height={15} /> Export
              </button>
              <button type="button" className="btn btn--danger btn--sm" disabled={bulkBusy} onClick={bulkDelete}>
                <TrashIcon width={15} height={15} /> Delete
              </button>
              <button type="button" className="icon-btn" style={{ color: "#fff" }} onClick={selection.clear} aria-label="Clear selection">
                <CloseIcon width={16} height={16} />
              </button>
            </div>
          ) : (
            <span>
              {loading && !items.length ? (
                "Loading enquiries…"
              ) : (
                <>
                  <strong>{data.totalElements}</strong> enquir{data.totalElements === 1 ? "y" : "ies"}
                  {chips.length > 0 ? " match your filters" : ""}
                  {totalAll !== null && chips.length > 0 && <> (of <strong>{totalAll}</strong>)</>}
                  {loading && <span className="cell-muted"> · updating…</span>}
                </>
              )}
            </span>
          )}
        </div>

        {!loading && !error && data.totalElements === 0 && (
          chips.length > 0 ? (
            <EmptyState
              Icon={SearchIcon}
              title="Koi enquiry match nahi hui"
              text="Search, status, date range ya filters badal kar dekhein."
              action={<button type="button" className="btn btn--ghost" onClick={clearAll}>Clear all filters</button>}
            />
          ) : (
            <EmptyState Icon={InboxIcon} title="Abhi koi enquiry nahi aayi" text="Website ke contact form se aane wali enquiries yahan dikhengi." />
          )
        )}

        {((loading && !items.length) || items.length > 0) && (
          <div className={loading && items.length ? "is-refreshing" : ""}>
            <EnquiryTable
              enquiries={items}
              startIndex={(data.page - 1) * data.size}
              loading={loading && !items.length}
              term={query.q}
              sort={query.sort}
              onSort={(sort) => setQuery({ sort })}
              selection={selection}
              busyIds={busyIds}
              onStatusChange={handleStatusChange}
              onOpen={(item) => setOpenId(item.id)}
              onDelete={handleDelete}
            />
          </div>
        )}

        {data.totalElements > 0 && (
          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            total={data.totalElements}
            startIndex={(data.page - 1) * data.size}
            pageSize={data.size}
            pageSizeOptions={PAGE_SIZES}
            itemLabel="enquiries"
            onPageChange={(page) => setQuery({ page })}
            onPageSizeChange={(size) => setQuery({ size })}
          />
        )}
      </section>

      {openEnquiry && (
        <EnquiryDrawer
          enquiry={openEnquiry}
          position={(data.page - 1) * data.size + openIndex + 1}
          total={data.totalElements}
          busy={busyIds.has(openEnquiry.id)}
          onPrev={openIndex > 0 ? () => setOpenId(items[openIndex - 1].id) : null}
          onNext={openIndex < items.length - 1 ? () => setOpenId(items[openIndex + 1].id) : null}
          onClose={() => setOpenId(null)}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
          onSaveNotes={handleSaveNotes}
        />
      )}
    </div>
  );
}
