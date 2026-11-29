import { useMemo, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CONTACT } from "../config";
import { useProducts } from "../hooks/useProducts";
import { usePageTitle } from "../hooks/usePageTitle";
import { OTHER_CATEGORY, groupByCategory } from "../utils/categories";
import { getImageUrl } from "../utils/imageUrl";
import { productSlug } from "../utils/slug";

const PAGE_SIZE = 12;

const SORTS = [
  { value: "name-asc", label: "Name: A → Z" },
  { value: "name-desc", label: "Name: Z → A" },
  { value: "newest", label: "Newest first" },
];

const categoryOf = (p) => (p.category || "").trim() || OTHER_CATEGORY;

const Icon = ({ d, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);
const SearchIcon = () => <Icon d={<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>} />;
const ArrowIcon = () => <Icon size={15} d={<path d="M5 12h14M13 6l6 6-6 6" />} />;
const CloseIcon = () => <Icon size={13} d={<path d="M18 6 6 18M6 6l12 12" />} />;
const LeafIcon = () => <Icon size={28} d={<><path d="M11 20A7 7 0 0 1 4 13c0-6 6-9 16-9 0 10-3 16-9 16Z" /><path d="M4 20c4-4 7-6 11-8" /></>} />;

function ProductTile({ product }) {
  const img = getImageUrl(product.imageName || product.imageUrl);
  const url = `/products/${productSlug(product)}`;
  return (
    <article className="ptile">
      <Link to={url} className="ptile-media" tabIndex={-1} aria-hidden="true">
        {img ? <img src={img} alt="" loading="lazy" /> : <span className="ptile-noimg"><LeafIcon />Image coming soon</span>}
      </Link>
      <div className="ptile-body">
        <span className="ptile-cat">{categoryOf(product)}</span>
        <h3>
          <Link to={url}>{product.name}</Link>
        </h3>
        {product.botanicalName && <em>{product.botanicalName}</em>}
        {product.shortDescription && <p>{product.shortDescription}</p>}
      </div>
      <div className="ptile-actions">
        <Link to={url} className="ptile-link">
          View details <ArrowIcon />
        </Link>
        <Link
          to={`/contact?product=${encodeURIComponent(product.name)}&pid=${encodeURIComponent(product.id)}`}
          className="ptile-enq"
        >
          Enquire
        </Link>
      </div>
    </article>
  );
}

function pageList(current, total) {
  const set = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out = [];
  sorted.forEach((n, i) => {
    if (i && n - sorted[i - 1] > 1) out.push(`gap${n}`);
    out.push(n);
  });
  return out;
}

export default function Products() {
  const [params, setParams] = useSearchParams();
  const selected = params.get("category") || "";
  const q = params.get("q") || "";
  const sort = params.get("sort") || "name-asc";
  const page = Math.max(1, Number(params.get("page")) || 1);

  const { products, categories, loading, error, retry } = useProducts();
  const listTop = useRef(null);
  usePageTitle(selected || "Products");

  const groups = useMemo(() => groupByCategory(products, categories), [products, categories]);
  const current = groups.find((g) => g.category === selected);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selected && categoryOf(p) !== selected) return false;
      if (!term) return true;
      return [p.name, p.botanicalName, p.shortDescription, p.category, p.applications]
        .filter(Boolean)
        .some((t) => t.toLowerCase().includes(term));
    });
    const byName = (a, b) => (a.name || "").localeCompare(b.name || "");
    if (sort === "name-desc") return list.sort((a, b) => byName(b, a));
    if (sort === "newest") {
      return list.sort((a, b) => String(b.createdAt || b.id).localeCompare(String(a.createdAt || a.id), undefined, { numeric: true }));
    }
    return list.sort(byName);
  }, [products, selected, q, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  function update(patch, { keepPage = false } = {}) {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(patch)) {
          if (!value || (key === "sort" && value === "name-asc") || (key === "page" && Number(value) === 1)) next.delete(key);
          else next.set(key, String(value));
        }
        if (!keepPage && !("page" in patch)) next.delete("page");
        return next;
      },
      { replace: !("page" in patch) }
    );
  }

  function goToPage(n) {
    update({ page: n });
    listTop.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const categoryLink = (name) => {
    const next = new URLSearchParams();
    if (name) next.set("category", name);
    if (q) next.set("q", q);
    if (sort !== "name-asc") next.set("sort", sort);
    const s = next.toString();
    return `/products${s ? `?${s}` : ""}`;
  };

  return (
    <>
      <div className="pl-hero">
        <div className="wrap">
          <div className="crumb">
            <Link to="/">Home</Link> / {selected ? <><Link to="/products">Products</Link> / {selected}</> : "Products"}
          </div>
          <h1>{selected || "Our products"}</h1>
          <p>
            {current?.description ||
              (selected
                ? `Browse our ${selected.toLowerCase()} — select a product for specifications and to send an enquiry.`
                : "Herbal powders, extracts, oils and Ayurvedic products for wholesalers, brands and manufacturers. Bulk supply with custom packaging.")}
          </p>

          <div className="pl-hero-row">
            <label className="pl-search">
              <SearchIcon />
              <input
                type="search"
                value={q}
                onChange={(e) => update({ q: e.target.value })}
                placeholder="Search by name, botanical name or use…"
                aria-label="Search products"
              />
            </label>
            {!loading && (
              <div className="pl-facts">
                <span><b>{products.length}</b> products</span>
                <span><b>{groups.length}</b> categories</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <section className="pl-section">
        <div className="wrap pl-layout">
          <aside className="pl-side" aria-label="Categories">
            <p className="pl-side-title">Categories</p>
            <nav className="pl-cats">
              <Link to={categoryLink("")} className={`pl-cat${selected ? "" : " on"}`}>
                <span>All products</span>
                <small>{products.length}</small>
              </Link>
              {groups.map((g) => (
                <Link key={g.category} to={categoryLink(g.category)} className={`pl-cat${selected === g.category ? " on" : ""}`}>
                  <span>{g.category}</span>
                  <small>{g.products.length}</small>
                </Link>
              ))}
            </nav>

            <div className="pl-help">
              <b>Need a custom spec or bulk quantity?</b>
              <p>Tell us the product, quantity and destination — we reply within 24 hours.</p>
              <Link to="/contact" className="btn sm">Request a quote</Link>
              <a href={`tel:${CONTACT.phoneLink}`}>or call {CONTACT.phone}</a>
            </div>
          </aside>

          <div className="pl-main" ref={listTop}>
            <div className="pl-toolbar">
              <p>
                {loading ? (
                  "Loading products…"
                ) : filtered.length ? (
                  <>
                    Showing <b>{start + 1}–{Math.min(start + PAGE_SIZE, filtered.length)}</b> of <b>{filtered.length}</b> product{filtered.length === 1 ? "" : "s"}
                  </>
                ) : (
                  "No products found"
                )}
              </p>
              <label className="pl-sort">
                Sort
                <select value={sort} onChange={(e) => update({ sort: e.target.value })}>
                  {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </label>
            </div>

            {(selected || q) && (
              <div className="pl-chips">
                {selected && (
                  <button type="button" onClick={() => update({ category: "" })}>
                    {selected} <CloseIcon />
                  </button>
                )}
                {q && (
                  <button type="button" onClick={() => update({ q: "" })}>
                    “{q}” <CloseIcon />
                  </button>
                )}
                <Link to="/products" className="pl-clear">Clear all</Link>
              </div>
            )}

            {error && !loading && (
              <p className="state">{error} <button type="button" className="btn out sm" onClick={retry}>Try again</button></p>
            )}

            {loading ? (
              <div className="pl-grid">
                {Array.from({ length: 6 }, (_, i) => <div key={i} className="ptile ptile--skel" />)}
              </div>
            ) : visible.length > 0 ? (
              <div className="pl-grid">
                {visible.map((p) => <ProductTile key={p.id} product={p} />)}
              </div>
            ) : (
              <div className="pl-empty">
                <LeafIcon />
                <h3>No matching products</h3>
                <p>
                  Try a different search or category — or tell us what you need and we'll check availability.
                </p>
                <div className="cta" style={{ justifyContent: "center" }}>
                  <Link to="/products" className="btn out sm">View all products</Link>
                  <Link to={`/contact${q ? `?product=${encodeURIComponent(q)}` : ""}`} className="btn sm">Send requirement</Link>
                </div>
              </div>
            )}

            {totalPages > 1 && !loading && (
              <nav className="pl-pager" aria-label="Pagination">
                <button type="button" onClick={() => goToPage(safePage - 1)} disabled={safePage <= 1}>‹ Prev</button>
                {pageList(safePage, totalPages).map((n) =>
                  typeof n === "string" ? (
                    <span key={n}>…</span>
                  ) : (
                    <button
                      type="button"
                      key={n}
                      className={n === safePage ? "on" : ""}
                      aria-current={n === safePage ? "page" : undefined}
                      onClick={() => goToPage(n)}
                    >
                      {n}
                    </button>
                  )
                )}
                <button type="button" onClick={() => goToPage(safePage + 1)} disabled={safePage >= totalPages}>Next ›</button>
              </nav>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
