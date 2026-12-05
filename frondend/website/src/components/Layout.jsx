import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useCompany } from "../hooks/useCompany";
import Navbar from "./Navbar";
import { useProducts } from "../hooks/useProducts";
import { groupByCategory } from "../utils/categories";

export default function Layout() {
  const CONTACT = useCompany();
  const { pathname, hash } = useLocation();
  const { products, categories } = useProducts();
  const groups = groupByCategory(products, categories);

  // Naye page par upar; "#section" link ho to us section tak scroll
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const t = setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>Herbal powders, extracts and botanicals from India</span>
          <span>
            <b>Email:</b> {CONTACT.email} &nbsp;&nbsp; <b>Mobile:</b> {CONTACT.phone}
          </span>
        </div>
      </div>

      <Navbar />

      <main>
        <Outlet />
      </main>

      <footer>
        <div className="wrap">
          <div className="fg">
            <div>
              <img src="/images/logo.png" alt={CONTACT.companyName} width="419" height="408" />
              <p style={{ margin: "0 0 14px", maxWidth: "34ch" }}>
                Herbal powders, extracts, natural oils and Ayurvedic products from India — for wholesalers, brands and manufacturers worldwide.
              </p>
              <Link className="btn sm" to="/contact">Request a quote</Link>
            </div>
            <div>
              <h4>Company</h4>
              <Link to="/about">About Us</Link>
              <Link to="/quality">Quality & Sourcing</Link>
              <Link to="/industries">Industries</Link>
              <Link to="/oem">OEM & Private Label</Link>
              <Link to="/contact">Contact Us</Link>
            </div>
            <div>
              <h4>Products</h4>
              <Link to="/products">All products</Link>
              {groups.slice(0, 5).map((g) => (
                <Link key={g.category} to={`/products?category=${encodeURIComponent(g.category)}`}>{g.category}</Link>
              ))}
            </div>
            <div>
              <h4>Resources</h4>
              <Link to="/herb-guide">Herb Guide</Link>
              <Link to="/faq">FAQs</Link>
              <h4 style={{ marginTop: 18 }}>Contact</h4>
              {CONTACT.email && <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>}
              {CONTACT.phone && <a href={`tel:${CONTACT.phoneLink}`}>{CONTACT.phone}</a>}
              {CONTACT.alternatePhone && <a href={`tel:${CONTACT.alternatePhoneLink}`}>{CONTACT.alternatePhone}</a>}
              {CONTACT.whatsappLink && <a href={CONTACT.whatsappLink} target="_blank" rel="noreferrer">WhatsApp</a>}
              {CONTACT.address && (
                <a className="f-addr" href={CONTACT.mapLink} target="_blank" rel="noreferrer">{CONTACT.address}</a>
              )}
            </div>
          </div>
          <div className="fb">
            <span>© {new Date().getFullYear()} {CONTACT.companyName}. All rights reserved.{CONTACT.gstNumber ? ` · GSTIN ${CONTACT.gstNumber}` : ""}{CONTACT.iecNumber ? ` · IEC ${CONTACT.iecNumber}` : ""}</span>
            <span>{CONTACT.tagline}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
