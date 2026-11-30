import { Link } from "react-router-dom";
import { VALUES, VISION, MISSION } from "../data/content";
import { getImageUrl } from "../utils/imageUrl";
import { productSlug } from "../utils/slug";

export function PageHead({ crumbs = [], title, text }) {
  return (
    <div className="pagehead">
      <div className="wrap">
        <div className="crumb">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              {" / "}
              {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}
            </span>
          ))}
        </div>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </div>
  );
}

export function Band({ title, text, to, label }) {
  return (
    <div className="band">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link className="btn" to={to}>{label}</Link>
      </div>
    </div>
  );
}

export function Values() {
  return (
    <div className="vals">
      {VALUES.map((v) => (
        <div className="val" key={v.title}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {v.icon.map((d) => <path d={d} key={d} />)}
          </svg>
          <h3>{v.title}</h3>
          <p>{v.text}</p>
        </div>
      ))}
    </div>
  );
}

export function VisionMission() {
  return (
    <div className="mv">
      <div><h3>Our vision</h3><p>{VISION}</p></div>
      <div><h3>Our mission</h3><p>{MISSION}</p></div>
    </div>
  );
}

export function ProductCard({ product }) {
  const img = getImageUrl(product.imageName || product.imageUrl);
  return (
    <Link className="pc" to={`/products/${productSlug(product)}`}>
      <span className="ph">
        {img ? (
          <img src={img} alt={`${product.name}${product.botanicalName ? ` (${product.botanicalName})` : ""}`} loading="lazy" />
        ) : (
          <span className="noimg">Image coming soon</span>
        )}
      </span>
      <span className="pi">
        <b>{product.name}</b>
        {product.botanicalName && <em>{product.botanicalName}</em>}
        <u>View details</u>
      </span>
    </Link>
  );
}

export function ProductGrid({ products, loading }) {
  if (loading) return <p className="state" role="status">Loading products...</p>;
  if (products.length === 0) {
    return (
      <p className="state">
        Our product list is being updated. Send us your requirement on the{" "}
        <Link to="/contact">contact page</Link> and we will reply with availability.
      </p>
    );
  }
  return (
    <div className="grid">
      {products.map((p) => <ProductCard product={p} key={p.id} />)}
    </div>
  );
}

/* ---------- Extra building blocks for content pages ---------- */

export function SectionHead({ eyebrow, title, text, center = false }) {
  return (
    <div className={`shead${center ? " center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="sec-t">{title}</h2>
      {text && <p className="sec-s">{text}</p>}
    </div>
  );
}

export function IconCards({ items, columns = 3 }) {
  return (
    <div className={`icards cols-${columns}`}>
      {items.map((item) => (
        <div className="icard" key={item.title}>
          {item.icon && (
            <span className="icard-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {item.icon.map((d) => <path d={d} key={d} />)}
              </svg>
            </span>
          )}
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}

export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function NumberedSteps({ items }) {
  return (
    <ol className="nsteps">
      {items.map((s, i) => (
        <li key={s.title}>
          <span className="nsteps-n">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
