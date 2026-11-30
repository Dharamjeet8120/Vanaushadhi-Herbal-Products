

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CONTACT } from "../config";
import "../assets/css/footer.css";

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 150);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              R.S. VEDIQ <span>INTERNATIONAL</span>
            </Link>

            <p>
              Exploring natural ingredients, Ayurvedic powders, herbal
              extracts, and natural oils for diverse business applications.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/about-us">About Us</Link>
            <Link to="/company-overview">Discover Our Company</Link>
            <Link to="/our-rd">Our R&D</Link>
          </div>

          <div className="footer-links">
            <h3>Explore</h3>
            <Link to="/our-products">Our Products</Link>
            <Link to="/our-vision">Our Vision</Link>
            <Link to="/oem">OEM</Link>
            <Link to="/contact-us">Contact Us</Link>
          </div>

          <div className="footer-links">
            <h3>Contact</h3>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={`tel:${CONTACT.phoneLink}`}>{CONTACT.phone}</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} R.S. Vediq International.
            All rights reserved.
          </p>
        </div>
      </footer>

      {showBackToTop && (
        <button
          type="button"
          className="footer-back-to-top"
          onClick={handleBackToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <span aria-hidden="true">↑</span>
        </button>
      )}
    </>
  );
}
