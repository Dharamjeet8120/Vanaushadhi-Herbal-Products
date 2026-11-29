import { Link } from "react-router-dom";
import "../assets/css/pages.css";

export default function NotFound() {
  return (
    <main className="page">
      <section className="page-hero">
        <p className="page-eyebrow">ERROR 404</p>
        <h1>Page not found</h1>
        <p>The page you're looking for doesn't exist or has moved.</p>
        <div className="page-actions page-actions-center">
          <Link to="/" className="page-btn page-btn-primary">
            Back to Home
          </Link>
          <Link to="/our-products" className="page-btn page-btn-outline">
            Our Products
          </Link>
        </div>
      </section>
    </main>
  );
}
