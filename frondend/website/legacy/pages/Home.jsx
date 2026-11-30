import { Link } from "react-router-dom";
import { CATEGORIES } from "../data/categories";
import { LOCAL_PRODUCTS } from "../data/localProducts";
import "../assets/css/pages.css";

const HIGHLIGHTS = [
  {
    title: "Rooted in Ayurveda",
    text: "Products inspired by India's centuries-old Ayurvedic tradition and natural ingredients.",
  },
  {
    title: "Quality First",
    text: "A commitment to premium-quality products and dependable export solutions.",
  },
  {
    title: "Responsible Business",
    text: "Honest, transparent practices and a focus on long-term customer relationships.",
  },
];

export default function Home() {
  return (
    <main className="page">
      <section className="home-hero">
        <p className="page-eyebrow">R.S. VEDIQ INTERNATIONAL</p>
        <h1>
          Nature's Wisdom.
          <span> Wellness for the World.</span>
        </h1>
        <p className="home-hero-text">
          Trusted exporter of Ayurvedic powders, herbal extracts, natural
          oils and lifestyle wellness products.
        </p>
        <div className="page-actions">
          <Link to="/our-products" className="page-btn page-btn-primary">
            Explore Products
          </Link>
          <Link to="/about-us" className="page-btn page-btn-outline">
            About Us
          </Link>
        </div>
      </section>

      <section className="page-section">
        <div className="page-section-head">
          <h2>Our Product Range</h2>
          <p>Choose a category to browse what we offer.</p>
        </div>

        <div className="category-grid">
          {CATEGORIES.map((category) => (
            <Link
              to={category.path}
              className="category-card"
              key={category.path}
            >
              <h3>{category.label}</h3>
              <p>{category.summary}</p>
              <span className="category-card-link">
                Browse <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="page-section">
        <div className="page-section-head">
          <h2>Featured Powders</h2>
          <p>Select a product for details and to send an enquiry.</p>
        </div>
        <div className="featured-grid">
          {LOCAL_PRODUCTS.map((product) => (
            <Link
              to={`/herbal-powders/${product.slug}`}
              className="featured-card"
              key={product.id}
            >
              <img src={product.imageUrl} alt={product.name} loading="lazy" />
              <b>{product.name}</b>
              <em>{product.botanicalName}</em>
            </Link>
          ))}
        </div>
      </section>

      <section className="page-section page-section-tint">
        <div className="page-section-head">
          <h2>Why R.S. Vediq</h2>
        </div>

        <div className="highlight-grid">
          {HIGHLIGHTS.map((item) => (
            <article className="highlight-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-cta">
        <h2>Looking for a specific product?</h2>
        <p>Tell us what you need and we'll get back to you.</p>
        <Link to="/contact-us" className="page-btn page-btn-light">
          Contact Us
        </Link>
      </section>
    </main>
  );
}
