import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import EmptyState from "../components/common/EmptyState";
import {
  BoxIcon,
  CheckIcon,
  CloseIcon,
  DownloadIcon,
  EyeIcon,
  EyeOffIcon,
  FilterIcon,
  GridIcon,
  ImageIcon,
  ListIcon,
  PlusIcon,
  RefreshIcon,
  SearchIcon,
  TagIcon,
  TrashIcon,
} from "../components/common/Icons";
import Pagination from "../components/common/Pagination";
import { useConfirm, useToast } from "../components/feedback/context";
import { PAGE_SIZES, ROUTES, productEditPath } from "../config/constants";
import ProductGrid from "../features/products/ProductGrid";
import ProductTable from "../features/products/ProductTable";
import {
  PRODUCT_QUERY_DEFAULTS,
  QUALITY_OPTIONS,
  SEARCH_IN_OPTIONS,
  SORT_OPTIONS,
  categoryCounts,
  categoryOf,
  completeness,
  filterProducts,
  isActive,
  productDate,
} from "../features/products/productFilters";
import useFetchList from "../hooks/useFetchList";
import useQueryState, { joinList, parseList } from "../hooks/useQueryState";
import useSelection from "../hooks/useSelection";
import useCategories from "../hooks/useCategories";
import {
  bulkProducts,
  deleteProduct,
  duplicateProduct,
  fetchProducts,
  setProductActive,
} from "../services/productService";
import { getApiError } from "../utils/apiError";
import { downloadCsv, todayStamp } from "../utils/csv";
import { DATE_PRESETS, presetLabel } from "../utils/dateRange";
import { paginate } from "../utils/paginate";
import "../styles/list-tools.css";
import "../styles/products.css";

function getProductsLoadError(err) {
  return getApiError(err, "Products load nahi hue. Backend API check karein.");
}

const CSV_COLUMNS = [
  { label: "ID", value: (p) => p.id },
  { label: "Name", value: (p) => p.name },
  { label: "Botanical Name", value: (p) => p.botanicalName },
  { label: "Category", value: (p) => categoryOf(p) },
  { label: "Status", value: (p) => (isActive(p) ? "Active" : "Inactive") },
  { label: "Slug", value: (p) => p.slug },
  { label: "Short Description", value: (p) => p.shortDescription },
  { label: "Plant Part", value: (p) => p.plantPartUsed },
  { label: "Form", value: (p) => p.form },
  { label: "Packaging", value: (p) => p.packaging },
  { label: "Meta Title", value: (p) => p.metaTitle },
  { label: "Details %", value: (p) => completeness(p).score },
  { label: "Image", value: (p) => p.imageUrl },
];

const STATUS_OPTIONS = [
  { value: "", label: "All" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

export default function ProductListPage() {
  const toast = useToast();
  const confirm = useConfirm();
  const navigate = useNavigate();
  const { categories: categoryList } = useCategories();

  const { data: products, loading, error, reload } = useFetchList(
    fetchProducts,
    getProductsLoadError
  );

  const [query, setQuery, resetQuery] = useQueryState(PRODUCT_QUERY_DEFAULTS);
  const [panelOpen, setPanelOpen] = useState(false);
  const [busyIds, setBusyIds] = useState(() => new Set());
  const [bulkBusy, setBulkBusy] = useState(false);

  const selectedCategories = parseList(query.cat);
  const categories = useMemo(
    () => categoryCounts(products, categoryList.map((c) => c.name)),
    [products, categoryList]
  );
  const hasDates = useMemo(() => products.some((p) => productDate(p)), [products]);

  const filtered = useMemo(() => filterProducts(products, query), [products, query]);
  const paging = paginate(filtered, query.page, query.size);

  const filteredIds = useMemo(() => filtered.map((p) => p.id), [filtered]);
  const selection = useSelection(filteredIds);

  const stats = useMemo(() => {
    const active = products.filter(isActive).length;
    return {
      total: products.length,
      active,
      inactive: products.length - active,
      noImage: products.filter((p) => !p.imageUrl).length,
    };
  }, [products]);

  // ---------- Active filter chips ----------
  const chips = [];
  if (query.q) {
    const where = query.in !== "all" ? ` in ${SEARCH_IN_OPTIONS.find((o) => o.value === query.in)?.label}` : "";
    chips.push({ key: "q", label: `Search${where}`, value: query.q, clear: { q: "", in: "all" } });
  }
  for (const cat of selectedCategories) {
    chips.push({
      key: `cat-${cat}`,
      label: "Category",
      value: cat,
      clear: { cat: joinList(selectedCategories.filter((c) => c !== cat)) },
    });
  }
  if (query.status) {
    chips.push({ key: "status", label: "Status", value: query.status === "active" ? "Active" : "Inactive", clear: { status: "" } });
  }
  if (query.quality) {
    chips.push({ key: "quality", label: "Details", value: QUALITY_OPTIONS.find((o) => o.value === query.quality)?.label, clear: { quality: "" } });
  }
  if (query.date) {
    const value = query.date === "custom" ? `${query.from || "…"} → ${query.to || "…"}` : presetLabel(query.date);
    chips.push({ key: "date", label: "Date", value, clear: { date: "", from: "", to: "" } });
  }

  const advancedCount = chips.filter((c) => c.key !== "q").length;

  function toggleCategory(name) {
    const next = selectedCategories.includes(name)
      ? selectedCategories.filter((c) => c !== name)
      : [...selectedCategories, name];
    setQuery({ cat: joinList(next) });
  }

  function clearAll() {
    resetQuery(["view", "size", "sort"]);
  }

  // ---------- Actions ----------
  function markBusy(id, value) {
    setBusyIds((previous) => {
      const next = new Set(previous);
      if (value) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  async function handleToggleActive(product) {
    const nextActive = !isActive(product);
    markBusy(product.id, true);
    try {
      await setProductActive(product, nextActive);
      toast.success(`"${product.name}" ab ${nextActive ? "website par dikh raha hai" : "website se hidden hai"}.`);
      reload();
    } catch (err) {
      toast.error(getApiError(err, "Status update nahi hua."));
    } finally {
      markBusy(product.id, false);
    }
  }

  async function handleDelete(product) {
    const ok = await confirm({
      title: "Product delete karein?",
      message: `"${product.name}" hamesha ke liye delete ho jayega. Yeh action undo nahi hota.`,
      confirmLabel: "Delete product",
      tone: "danger",
    });
    if (!ok) return;

    markBusy(product.id, true);
    try {
      await deleteProduct(product.id);
      toast.success("Product delete ho gaya.");
      reload();
    } catch (err) {
      toast.error(getApiError(err, "Product delete nahi hua."));
    } finally {
      markBusy(product.id, false);
    }
  }

  async function handleDuplicate(product) {
    markBusy(product.id, true);
    try {
      const copy = await duplicateProduct(product.id);
      toast.success(`"${product.name}" ki copy ban gayi (Inactive). Ab details edit karein.`);
      navigate(productEditPath(copy.id));
    } catch (err) {
      toast.error(getApiError(err, "Copy nahi bani."));
      markBusy(product.id, false);
    }
  }

  const selectedProducts = filtered.filter((p) => selection.isSelected(p.id));

  // Ek hi API call mein saare selected products par action
  async function runBulk(label, action) {
    setBulkBusy(true);
    try {
      const result = await bulkProducts(selectedProducts.map((p) => p.id), action);
      const done = result?.updated ?? selectedProducts.length;
      toast.success(`${done} product${done === 1 ? "" : "s"} ${label}.`);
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
      title: `${selectedProducts.length} products delete karein?`,
      message: "Select kiye gaye saare products hamesha ke liye delete ho jayenge.",
      confirmLabel: "Delete all",
      tone: "danger",
    });
    if (ok) runBulk("delete ho gaye", "delete");
  }

  function bulkSetActive(active) {
    runBulk(active ? "active ho gaye" : "inactive ho gaye", active ? "activate" : "deactivate");
  }

  function exportCsv(rows) {
    downloadCsv(`products-${todayStamp()}.csv`, CSV_COLUMNS, rows);
    toast.info(`${rows.length} products CSV mein export hue.`);
  }

  const noProducts = !loading && !error && products.length === 0;
  const noMatches = !loading && products.length > 0 && filtered.length === 0;

  return (
    <div className="product-list-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Products</p>
          <h1>Product List</h1>
          <p className="page-subtitle">
            Saare products ek jagah — search, filter, sort aur bulk actions ke saath.
          </p>
        </div>

        <div className="page-actions">
          <button type="button" className="btn btn--ghost" onClick={reload} disabled={loading}>
            <RefreshIcon width={16} height={16} /> Refresh
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => exportCsv(filtered)}
            disabled={filtered.length === 0}
          >
            <DownloadIcon width={16} height={16} /> Export CSV
          </button>
          <Link to={ROUTES.productAdd} className="btn btn--primary">
            <PlusIcon width={16} height={16} /> Add Product
          </Link>
        </div>
      </header>

      {/* Quick stats — click karke filter lagta hai */}
      <section className="stats" aria-label="Product summary">
        <button
          type="button"
          className={`stat${!query.status && !query.quality ? " active" : ""}`}
          onClick={() => setQuery({ status: "", quality: "" })}
        >
          <span className="stat-icon"><BoxIcon width={20} height={20} /></span>
          <span className="stat-body"><span>Total products</span><strong>{loading ? "…" : stats.total}</strong></span>
        </button>
        <button
          type="button"
          className={`stat${query.status === "active" ? " active" : ""}`}
          onClick={() => setQuery({ status: query.status === "active" ? "" : "active" })}
        >
          <span className="stat-icon"><EyeIcon width={20} height={20} /></span>
          <span className="stat-body"><span>Active on website</span><strong>{loading ? "…" : stats.active}</strong></span>
        </button>
        <button
          type="button"
          className={`stat${query.status === "inactive" ? " active" : ""}`}
          onClick={() => setQuery({ status: query.status === "inactive" ? "" : "inactive" })}
        >
          <span className="stat-icon stat-icon--gray"><EyeOffIcon width={20} height={20} /></span>
          <span className="stat-body"><span>Inactive / hidden</span><strong>{loading ? "…" : stats.inactive}</strong></span>
        </button>
        <button
          type="button"
          className={`stat${query.quality === "no-image" ? " active" : ""}`}
          onClick={() => setQuery({ quality: query.quality === "no-image" ? "" : "no-image" })}
        >
          <span className="stat-icon stat-icon--amber"><ImageIcon width={20} height={20} /></span>
          <span className="stat-body"><span>Missing image</span><strong>{loading ? "…" : stats.noImage}</strong></span>
        </button>
      </section>

      {error && (
        <div className="alert" role="alert">
          <p>{error}</p>
          <button type="button" className="btn btn--ghost btn--sm" onClick={reload}>
            Try again
          </button>
        </div>
      )}

      <section className="list-card">
        {/* Toolbar */}
        <div className="toolbar">
          <label className="search-box">
            <SearchIcon width={18} height={18} />
            <input
              type="search"
              value={query.q}
              onChange={(event) => setQuery({ q: event.target.value })}
              placeholder="Search products…"
              aria-label="Search products"
            />
            {query.q && (
              <button type="button" className="search-clear" aria-label="Clear search" onClick={() => setQuery({ q: "" })}>
                <CloseIcon width={12} height={12} />
              </button>
            )}
            <select
              value={query.in}
              onChange={(event) => setQuery({ in: event.target.value })}
              aria-label="Search in"
            >
              {SEARCH_IN_OPTIONS.map((o) => (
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

          <select
            className="toolbar-select"
            value={query.sort}
            onChange={(event) => setQuery({ sort: event.target.value })}
            aria-label="Sort by"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>Sort: {o.label}</option>
            ))}
          </select>

          <div className="view-toggle" role="group" aria-label="View">
            <button
              type="button"
              className={query.view === "table" ? "active" : ""}
              onClick={() => setQuery({ view: "table", page: query.page })}
              aria-label="Table view"
              title="Table view"
            >
              <ListIcon width={17} height={17} />
            </button>
            <button
              type="button"
              className={query.view === "grid" ? "active" : ""}
              onClick={() => setQuery({ view: "grid", page: query.page })}
              aria-label="Grid view"
              title="Grid view"
            >
              <GridIcon width={17} height={17} />
            </button>
          </div>
        </div>

        {/* Advanced filters */}
        {panelOpen && (
          <div className="filter-panel">
            <div className="filter-field filter-field--wide">
              <span>Category <small className="cell-muted">(multiple select kar sakte hain)</small></span>
              <div className="pill-group">
                {categories.map(({ name, count }) => (
                  <button
                    type="button"
                    key={name}
                    className={`pill${selectedCategories.includes(name) ? " active" : ""}`}
                    onClick={() => toggleCategory(name)}
                    aria-pressed={selectedCategories.includes(name)}
                  >
                    {selectedCategories.includes(name) ? <CheckIcon width={14} height={14} /> : <TagIcon width={14} height={14} />}
                    {name}
                    <small>{count}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-field">
              <span>Status</span>
              <div className="segmented" role="group">
                {STATUS_OPTIONS.map((o) => (
                  <button
                    type="button"
                    key={o.value}
                    className={query.status === o.value ? "active" : ""}
                    onClick={() => setQuery({ status: o.value })}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="filter-field">
              <span>Details / Data quality</span>
              <select value={query.quality} onChange={(event) => setQuery({ quality: event.target.value })}>
                {QUALITY_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </label>

            {hasDates && (
              <label className="filter-field">
                <span>Date added / updated</span>
                <select
                  value={query.date}
                  onChange={(event) => setQuery({ date: event.target.value, from: "", to: "" })}
                >
                  {DATE_PRESETS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </label>
            )}

            {hasDates && query.date === "custom" && (
              <div className="filter-field">
                <span>Custom range</span>
                <div className="date-pair">
                  <input
                    type="date"
                    value={query.from}
                    max={query.to || undefined}
                    onChange={(event) => setQuery({ from: event.target.value })}
                    aria-label="From date"
                  />
                  <input
                    type="date"
                    value={query.to}
                    min={query.from || undefined}
                    onChange={(event) => setQuery({ to: event.target.value })}
                    aria-label="To date"
                  />
                </div>
              </div>
            )}

            <div className="filter-panel-foot">
              <button type="button" className="btn btn--ghost btn--sm" onClick={clearAll} disabled={chips.length === 0}>
                Reset all
              </button>
              <button type="button" className="btn btn--primary btn--sm" onClick={() => setPanelOpen(false)}>
                Show {filtered.length} result{filtered.length === 1 ? "" : "s"}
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

        {/* Results meta / bulk actions */}
        <div className="results-meta">
          {selection.count > 0 ? (
            <div className="bulk-bar">
              <span>{selection.count} selected</span>
              <button type="button" className="btn btn--ghost btn--sm" disabled={bulkBusy} onClick={() => bulkSetActive(true)}>
                <EyeIcon width={15} height={15} /> Activate
              </button>
              <button type="button" className="btn btn--ghost btn--sm" disabled={bulkBusy} onClick={() => bulkSetActive(false)}>
                <EyeOffIcon width={15} height={15} /> Deactivate
              </button>
              <button type="button" className="btn btn--ghost btn--sm" disabled={bulkBusy} onClick={() => exportCsv(selectedProducts)}>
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
            <>
              <span>
                {loading ? (
                  "Loading products…"
                ) : (
                  <>
                    <strong>{filtered.length}</strong> of <strong>{products.length}</strong> products
                    {chips.length > 0 && " match your filters"}
                  </>
                )}
              </span>
              {!loading && filtered.length > paging.pageItems.length && (
                <button type="button" className="link-btn" style={{ color: "var(--brand)" }} onClick={() => selection.setMany(filteredIds, true)}>
                  Select all {filtered.length}
                </button>
              )}
            </>
          )}
        </div>

        {noProducts && (
          <EmptyState
            Icon={BoxIcon}
            title="Abhi koi product nahi hai"
            text="Pehla product add karein — woh turant website ke Products menu mein dikhne lagega."
            action={
              <Link to={ROUTES.productAdd} className="btn btn--primary">
                <PlusIcon width={16} height={16} /> Add first product
              </Link>
            }
          />
        )}

        {noMatches && (
          <EmptyState
            Icon={SearchIcon}
            title="Koi product match nahi hua"
            text="Search ya filters badal kar dekhein."
            action={
              <button type="button" className="btn btn--ghost" onClick={clearAll}>
                Clear all filters
              </button>
            }
          />
        )}

        {(loading || paging.pageItems.length > 0) &&
          (query.view === "grid" ? (
            <ProductGrid
              products={paging.pageItems}
              loading={loading}
              term={query.q}
              selection={selection}
              busyIds={busyIds}
              onToggleActive={handleToggleActive}
              onDuplicate={handleDuplicate}
              onDelete={handleDelete}
            />
          ) : (
            <ProductTable
              products={paging.pageItems}
              loading={loading}
              term={query.q}
              sort={query.sort}
              onSort={(sort) => setQuery({ sort })}
              selection={selection}
              busyIds={busyIds}
              showDate={hasDates}
              onToggleActive={handleToggleActive}
              onDuplicate={handleDuplicate}
              onDelete={handleDelete}
            />
          ))}

        {!loading && (
          <Pagination
            page={paging.page}
            totalPages={paging.totalPages}
            total={paging.total}
            startIndex={paging.startIndex}
            pageSize={paging.pageSize}
            pageSizeOptions={PAGE_SIZES}
            itemLabel="products"
            onPageChange={(page) => setQuery({ page })}
            onPageSizeChange={(size) => setQuery({ size })}
          />
        )}
      </section>
    </div>
  );
}
