import { useMemo } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRightIcon,
  BoxIcon,
  EyeIcon,
  ImageIcon,
  ListIcon,
  MessageIcon,
  PlusIcon,
  SparkIcon,
} from "../components/common/Icons";
import { ROUTES, productEditPath } from "../config/constants";
import { ProductThumb, ScoreBar } from "../features/products/ProductTable";
import { completeness, isActive } from "../features/products/productFilters";
import { initials } from "../features/enquiries/enquiryFilters";
import useFetchList from "../hooks/useFetchList";
import { getUsername } from "../services/authStorage";
import {
  ENQUIRY_STATUSES,
  fetchEnquiryStats,
  searchEnquiries,
  statusMeta,
} from "../services/enquiryService";
import { fetchProducts } from "../services/productService";
import { timeAgo } from "../utils/dateRange";
import "../styles/dashboard.css";

const countLoadError = () => "Count load nahi hua";

// Dashboard ke liye: stats + 5 latest enquiries ek saath
async function fetchEnquiryOverview() {
  const [stats, recent] = await Promise.all([
    fetchEnquiryStats(),
    searchEnquiries({ sort: "newest", page: 1, size: 5 }),
  ]);
  return [{ stats, recent: recent.content || [] }];
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const products = useFetchList(fetchProducts, countLoadError);
  const enquiries = useFetchList(fetchEnquiryOverview, countLoadError);
  const overview = useMemo(() => enquiries.data[0] || { stats: null, recent: [] }, [enquiries.data]);

  const show = (list, value) => (list.loading ? "…" : list.error ? "—" : value);

  const summary = useMemo(() => {
    const p = products.data;
    const st = overview.stats || {};
    return {
      products: p.length,
      active: p.filter(isActive).length,
      noImage: p.filter((x) => !x.imageUrl).length,
      enquiries: st.total ?? 0,
      week: st.week ?? 0,
      newCount: st.byStatus?.NEW ?? 0,
      byStatus: st.byStatus || {},
      recent: overview.recent,
      attention: [...p]
        .map((x) => ({ product: x, score: completeness(x).score }))
        .filter((x) => x.score < 100)
        .sort((a, b) => a.score - b.score)
        .slice(0, 5),
    };
  }, [products.data, overview]);

  return (
    <div className="dashboard">
      <section className="dash-hero">
        <div>
          <p className="eyebrow">Vanaushadhi Admin</p>
          <h1>
            {greeting()}, {getUsername()}
          </h1>
          <p className="page-subtitle">Aaj ka overview — products manage karein aur nayi enquiries ka jawab dein.</p>
        </div>
        <div className="page-actions">
          <Link to={ROUTES.productAdd} className="btn btn--primary">
            <PlusIcon width={16} height={16} /> Add Product
          </Link>
          <Link to={ROUTES.products} className="btn btn--ghost">
            <ListIcon width={16} height={16} /> Product List
          </Link>
        </div>
      </section>

      <section className="stats">
        <Link to={ROUTES.products} className="stat stat-link">
          <span className="stat-icon"><BoxIcon width={20} height={20} /></span>
          <span className="stat-body"><span>Total products</span><strong>{show(products, summary.products)}</strong></span>
        </Link>
        <Link to={`${ROUTES.products}?status=active`} className="stat stat-link">
          <span className="stat-icon"><EyeIcon width={20} height={20} /></span>
          <span className="stat-body"><span>Live on website</span><strong>{show(products, summary.active)}</strong></span>
        </Link>
        <Link to={ROUTES.enquiries} className="stat stat-link">
          <span className="stat-icon stat-icon--blue"><MessageIcon width={20} height={20} /></span>
          <span className="stat-body"><span>Total enquiries</span><strong>{show(enquiries, summary.enquiries)}</strong></span>
        </Link>
        <Link to={`${ROUTES.enquiries}?status=NEW`} className="stat stat-link">
          <span className="stat-icon stat-icon--amber"><SparkIcon width={20} height={20} /></span>
          <span className="stat-body"><span>New — reply pending</span><strong>{show(enquiries, summary.newCount)}</strong></span>
        </Link>
      </section>

      {!enquiries.loading && !enquiries.error && summary.enquiries > 0 && (
        <section className="card pipeline">
          <header>
            <h2>Enquiry pipeline</h2>
            <span className="cell-muted">{summary.week} in last 7 days</span>
          </header>
          <div className="pipeline-bar" aria-hidden="true">
            {ENQUIRY_STATUSES.map((s) => {
              const n = summary.byStatus[s.value] || 0;
              return n ? <span key={s.value} className={`seg seg--${s.tone}`} style={{ flexGrow: n }} title={`${s.label}: ${n}`} /> : null;
            })}
          </div>
          <div className="pipeline-legend">
            {ENQUIRY_STATUSES.map((s) => (
              <Link key={s.value} to={`${ROUTES.enquiries}?status=${s.value}`} className="pipeline-item">
                <span className={`seg-dot seg--${s.tone}`} />
                {s.label}
                <strong>{summary.byStatus[s.value] || 0}</strong>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="dash-panels">
        <section className="card dash-panel">
          <header>
            <h2>Recent enquiries</h2>
            <Link to={ROUTES.enquiries}>
              View all <ArrowRightIcon width={15} height={15} />
            </Link>
          </header>
          {enquiries.loading ? (
            <p className="dash-empty">Loading…</p>
          ) : summary.recent.length === 0 ? (
            <p className="dash-empty">Abhi koi enquiry nahi hai.</p>
          ) : (
            <ul className="dash-list">
              {summary.recent.map((e) => (
                <li key={e.id}>
                  <span className="enq-avatar-sm">{initials(e.name)}</span>
                  <span className="dash-list-text">
                    <strong>{e.name || "Unknown"}</strong>
                    <small>{e.productName ? `${e.productName} · ` : ""}{e.subject || e.message || "—"}</small>
                  </span>
                  <span className={`badge badge--plain dash-status dash-status--${statusMeta(e.status).tone}`}>{statusMeta(e.status).label}</span>
                  <span className="cell-muted">{timeAgo(e.createdAt)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card dash-panel">
          <header>
            <h2>Products needing details</h2>
            <Link to={`${ROUTES.products}?quality=incomplete&sort=score-asc`}>
              View all <ArrowRightIcon width={15} height={15} />
            </Link>
          </header>
          {products.loading ? (
            <p className="dash-empty">Loading…</p>
          ) : summary.attention.length === 0 ? (
            <p className="dash-empty">
              <ImageIcon width={16} height={16} /> Sabhi products ki details poori hain. 🎉
            </p>
          ) : (
            <ul className="dash-list">
              {summary.attention.map(({ product }) => (
                <li key={product.id}>
                  <ProductThumb product={product} size={38} />
                  <Link to={productEditPath(product.id)} className="dash-list-text">
                    <strong>{product.name}</strong>
                    <small>{product.category || "No category"}</small>
                  </Link>
                  <ScoreBar product={product} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
