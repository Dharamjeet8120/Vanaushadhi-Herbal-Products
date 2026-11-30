import { useState } from "react";
import { Link } from "react-router-dom";

import EmptyState from "../components/common/EmptyState";
import Highlight from "../components/common/Highlight";
import { CloseIcon, EditIcon, LeafIcon, RefreshIcon, SearchIcon } from "../components/common/Icons";
import { useToast } from "../components/feedback/context";
import { productEditPath } from "../config/constants";
import { ProductThumb } from "../features/products/ProductTable";
import useFetchList from "../hooks/useFetchList";
import { fetchProducts, setProductInHerbGuide } from "../services/productService";
import { getApiError } from "../utils/apiError";
import "../styles/list-tools.css";
import "../styles/products.css";

const loadError = (err) => getApiError(err, "Products load nahi hue.");

// Guide card ke liye kaunsi details bhari hain
const GUIDE_FIELDS = [
  ["botanicalName", "Botanical"],
  ["plantPartUsed", "Part used"],
  ["herbColor", "Colour"],
  ["applications", "Uses"],
  ["herbNote", "Description"],
];

export default function HerbGuideAdminPage() {
  const toast = useToast();
  const { data: products, loading, error, reload } = useFetchList(fetchProducts, loadError);
  const [filter, setFilter] = useState("in");
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(() => new Set());

  const inGuide = products.filter((p) => p.showInHerbGuide);
  const term = q.trim().toLowerCase();
  const list = products
    .filter((p) => (filter === "in" ? p.showInHerbGuide : filter === "out" ? !p.showInHerbGuide : true))
    .filter((p) => !term || `${p.name} ${p.herbName || ""} ${p.botanicalName || ""}`.toLowerCase().includes(term))
    .sort((a, b) => (a.herbName || a.name).localeCompare(b.herbName || b.name));

  async function toggle(product) {
    setBusy((s) => new Set(s).add(product.id));
    try {
      await setProductInHerbGuide(product, !product.showInHerbGuide);
      toast.success(product.showInHerbGuide ? `"${product.name}" guide se hata diya.` : `"${product.name}" guide mein add ho gaya.`);
      reload();
    } catch (err) {
      toast.error(getApiError(err, "Update nahi hua."));
    } finally {
      setBusy((s) => {
        const next = new Set(s);
        next.delete(product.id);
        return next;
      });
    }
  }

  return (
    <div>
      <header className="page-header">
        <div>
          <p className="eyebrow">Website</p>
          <h1>Herb Guide</h1>
          <p className="page-subtitle">
            Website ke Resources → Herb Guide page par kaun se products dikhen. Rang aur description product ke Edit page (section 5) mein bharein.
          </p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn btn--ghost" onClick={reload} disabled={loading}>
            <RefreshIcon width={16} height={16} /> Refresh
          </button>
        </div>
      </header>

      {error && <div className="alert" role="alert"><p>{error}</p></div>}

      <section className="list-card">
        <div className="toolbar">
          <label className="search-box">
            <SearchIcon width={18} height={18} />
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" />
            {q && (
              <button type="button" className="search-clear" aria-label="Clear" onClick={() => setQ("")}>
                <CloseIcon width={12} height={12} />
              </button>
            )}
          </label>
          <div className="segmented" role="group" style={{ minWidth: 300 }}>
            {[["in", `In guide (${inGuide.length})`], ["out", `Not in guide (${products.length - inGuide.length})`], ["all", "All"]].map(([v, l]) => (
              <button key={v} type="button" className={filter === v ? "active" : ""} onClick={() => setFilter(v)}>{l}</button>
            ))}
          </div>
        </div>

        {!loading && list.length === 0 && (
          <EmptyState
            Icon={LeafIcon}
            title={filter === "in" ? "Herb Guide abhi khaali hai" : "Koi product nahi mila"}
            text={filter === "in" ? "‘Not in guide’ tab se products ko guide mein add karein." : "Search badal kar dekhein."}
          />
        )}

        {list.length > 0 && (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product / herb</th>
                  <th>Guide details</th>
                  <th>In guide</th>
                  <th className="col-actions">Edit</th>
                </tr>
              </thead>
              <tbody>
                {list.map((p) => {
                  const missing = GUIDE_FIELDS.filter(([f]) => !(p[f] || (f === "herbNote" && p.shortDescription)));
                  return (
                    <tr key={p.id}>
                      <td>
                        <span className="p-cell">
                          <ProductThumb product={p} size={44} />
                          <span className="p-cell-text">
                            <strong><Highlight text={p.herbName || p.name} term={q} /></strong>
                            {p.botanicalName && <em>{p.botanicalName}</em>}
                            {p.herbName && <small>{p.name}</small>}
                          </span>
                        </span>
                      </td>
                      <td>
                        {missing.length === 0 ? (
                          <span className="badge badge--green">Complete</span>
                        ) : (
                          <span className="cell-muted" title="Product edit karke bharein">Missing: {missing.map(([, l]) => l).join(", ")}</span>
                        )}
                      </td>
                      <td>
                        <label className="switch">
                          <input type="checkbox" checked={Boolean(p.showInHerbGuide)} disabled={busy.has(p.id)} onChange={() => toggle(p)} />
                          <span className="switch-track" />
                        </label>
                      </td>
                      <td className="col-actions">
                        <Link className="icon-btn" to={`${productEditPath(p.id)}#herb-guide`} title="Edit guide details" aria-label="Edit">
                          <EditIcon width={17} height={17} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
