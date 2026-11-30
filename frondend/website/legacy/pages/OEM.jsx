import { Link } from "react-router-dom";
import "../assets/css/pages.css";

const POINTS = [
  "Your brand name and label",
  "Pack sizes to suit your market",
  "Bulk and small-batch orders",
];

export default function OEM() {
  return (
    <main className="page">
      <section className="page-hero">
        <p className="page-eyebrow">OEM & PRIVATE LABEL</p>
        <h1>Herbal products under your own brand</h1>
        <p>
          We work with you on specifications, pack size and labelling for your
          market.
        </p>
        <div className="page-actions page-actions-center">
          <Link to="/contact-us" className="page-btn page-btn-primary">
            Send OEM Enquiry
          </Link>
        </div>
      </section>

      <section className="page-section page-section-tint">
        <div className="highlight-grid">
          {POINTS.map((point) => (
            <article className="highlight-card" key={point}>
              <h3>{point}</h3>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
