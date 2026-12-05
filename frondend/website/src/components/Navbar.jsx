import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCompany } from "../hooks/useCompany";
import { useProducts } from "../hooks/useProducts";
import { groupByCategory } from "../utils/categories";
import { getImageUrl } from "../utils/imageUrl";
import { productSlug } from "../utils/slug";

const on = ({ isActive }) => (isActive ? "on" : "");
const MAX_IN_PANEL = 8;

const categoryUrl = (category) => `/products?category=${encodeURIComponent(category)}`;

/* ---------- Small inline icons ---------- */
const Svg = ({ children, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const LeafIcon = () => <Svg><path d="M11 20A7 7 0 0 1 4 13c0-6 6-9 16-9 0 10-3 16-9 16Z" /><path d="M4 20c4-4 7-6 11-8" /></Svg>;
const DropIcon = () => <Svg><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" /></Svg>;
const SparkIcon = () => <Svg><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></Svg>;
const BoxIcon = () => <Svg><path d="M21 8 12 3 3 8l9 5 9-5Z" /><path d="M3 8v8l9 5 9-5V8M12 13v8" /></Svg>;
const ArrowIcon = ({ size = 16 }) => <Svg size={size}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>;
const ChevronIcon = ({ size = 16 }) => <Svg size={size}><path d="m6 9 6 6 6-6" /></Svg>;
const SearchIcon = () => <Svg size={18}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></Svg>;

function categoryIcon(name) {
  const n = name.toLowerCase();
  if (n.includes("oil")) return <DropIcon />;
  if (n.includes("lifestyle") || n.includes("ayurvedic")) return <SparkIcon />;
  if (n.includes("powder") || n.includes("herbal") || n.includes("extract")) return <LeafIcon />;
  return <BoxIcon />;
}

function Thumb({ product }) {
  const src = getImageUrl(product.imageName || product.imageUrl);
  return (
    <span className="mm-thumb">
      {src ? <img src={src} alt="" loading="lazy" /> : <LeafIcon />}
    </span>
  );
}

/* ---------- Desktop mega menu ---------- */
function MegaMenu({ groups, total, open, onOpen, onClose }) {
  const CONTACT = useCompany();
  const [activeCat, setActiveCat] = useState("");
  const [term, setTerm] = useState("");
  const closeTimer = useRef(null);

  const current = groups.find((g) => g.category === activeCat) || groups[0];

  const results = useMemo(() => {
    const q = term.trim().toLowerCase();
    if (!q) return null;
    return groups
      .flatMap((g) => g.products)
      .filter((p) => [p.name, p.botanicalName, p.category].filter(Boolean).some((t) => t.toLowerCase().includes(q)));
  }, [groups, term]);

  function enter() {
    clearTimeout(closeTimer.current);
    onOpen();
  }
  function leave() {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(onClose, 160);
  }
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  const list = results ?? current?.products.slice(0, MAX_IN_PANEL) ?? [];

  return (
    <div
      className={`has-mega${open ? " open" : ""}`}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={enter}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) leave();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          onClose();
          e.currentTarget.querySelector(".mm-trigger")?.focus();
        }
      }}
    >
      <NavLink
        to="/products"
        className={({ isActive }) => `mm-trigger${isActive ? " on" : ""}`}
        aria-haspopup="true"
        aria-expanded={open}
      >
        Products <ChevronIcon size={15} />
      </NavLink>

      {groups.length > 0 && (
        <div className="mega" role="region" aria-label="Products menu">
          <div className="wrap mega-inner">
            {/* Categories */}
            <div className="mm-cats">
              <p className="mm-label">Categories</p>
              {groups.map((g) => {
                const isActive = !results && current?.category === g.category;
                return (
                  <Link
                    key={g.category}
                    to={categoryUrl(g.category)}
                    className={`mm-cat${isActive ? " active" : ""}`}
                    onMouseEnter={() => {
                      setActiveCat(g.category);
                      setTerm("");
                    }}
                    onFocus={() => setActiveCat(g.category)}
                  >
                    <span className="mm-cat-icon">{categoryIcon(g.category)}</span>
                    <span className="mm-cat-text">
                      <b>{g.category}</b>
                      <small>{g.products.length} product{g.products.length === 1 ? "" : "s"}</small>
                    </span>
                    <ArrowIcon size={15} />
                  </Link>
                );
              })}
              <Link to="/products" className="mm-all">
                View all {total} products <ArrowIcon size={15} />
              </Link>
            </div>

            {/* Products of the active category */}
            <div className="mm-products">
              <div className="mm-head">
                <div>
                  <p className="mm-label">{results ? "Search results" : "Featured in"}</p>
                  <h3>{results ? `${results.length} match${results.length === 1 ? "" : "es"} for “${term.trim()}”` : current?.category}</h3>
                </div>
                <label className="mm-search">
                  <SearchIcon />
                  <input
                    type="search"
                    value={term}
                    onChange={(e) => setTerm(e.target.value)}
                    placeholder="Search products…"
                    aria-label="Search products"
                  />
                </label>
              </div>

              {list.length === 0 ? (
                <p className="mm-empty">
                  No product found. <Link to="/contact">Send us your requirement</Link> and we'll check availability.
                </p>
              ) : (
                <div className="mm-grid">
                  {list.slice(0, 12).map((p) => (
                    <Link key={p.id} to={`/products/${productSlug(p)}`} className="mm-item">
                      <Thumb product={p} />
                      <span className="mm-item-text">
                        <b>{p.name}</b>
                        {p.botanicalName ? <em>{p.botanicalName}</em> : <small>{p.category}</small>}
                      </span>
                    </Link>
                  ))}
                </div>
              )}

              {!results && current && current.products.length > MAX_IN_PANEL && (
                <Link to={categoryUrl(current.category)} className="mm-more">
                  See all {current.products.length} in {current.category} <ArrowIcon size={15} />
                </Link>
              )}
            </div>

            {/* Promo / CTA */}
            <aside className="mm-promo">
              <span className="mm-promo-tag">Bulk · Export · OEM</span>
              <h3>Sourcing for your brand?</h3>
              <p>Get specifications, price and custom packaging for bulk orders — reply within 24 hours.</p>
              <Link to="/contact" className="mm-promo-btn">
                Request a quote <ArrowIcon size={15} />
              </Link>
              <Link to="/oem" className="mm-promo-link">
                Private label &amp; OEM →
              </Link>
              <a href={`tel:${CONTACT.phoneLink}`} className="mm-promo-phone">
                Call {CONTACT.phone}
              </a>
            </aside>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Small dropdown (Company / Resources) ---------- */
const COMPANY_LINKS = [
  { to: "/about", label: "About Us", text: "Our story, vision and values" },
  { to: "/quality", label: "Quality & Sourcing", text: "Process, checks and packing" },
  { to: "/industries", label: "Industries", text: "Who we supply" },
];

const RESOURCE_LINKS = [
  { to: "/herb-guide", label: "Herb Guide", text: "Botanical names and uses" },
  { to: "/faq", label: "FAQs", text: "Ordering, shipping and OEM" },
];

function NavDropdown({ label, links }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const timer = useRef(null);
  const active = links.some((l) => pathname.startsWith(l.to));

  const enter = () => {
    clearTimeout(timer.current);
    setOpen(true);
  };
  const leave = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), 150);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <div
      className={`has-dd2${open ? " open" : ""}`}
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocus={enter}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) leave();
      }}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button type="button" className={`dd2-trigger${active ? " on" : ""}`} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {label} <ChevronIcon size={15} />
      </button>
      <div className="dd2">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? "on" : "")}>
            <b>{l.label}</b>
            <small>{l.text}</small>
          </NavLink>
        ))}
      </div>
    </div>
  );
}

/* ---------- Mobile drawer ---------- */
function MobileMenu({ open, groups, onClose }) {
  const CONTACT = useCompany();
  const [productsOpen, setProductsOpen] = useState(true);
  const [openCat, setOpenCat] = useState("");

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <>
      <div className={`mnav-backdrop${open ? " show" : ""}`} onClick={onClose} aria-hidden="true" />
      <aside className={`mnav${open ? " show" : ""}`} aria-label="Mobile menu" aria-hidden={!open} inert={!open}>
        <div className="mnav-head">
          <img src="/images/logo.png" alt="RS Vediq International" width="419" height="408" />
          <button type="button" className="mnav-close" onClick={onClose} aria-label="Close menu">
            <Svg><path d="M18 6 6 18M6 6l12 12" /></Svg>
          </button>
        </div>

        <nav className="mnav-links" aria-label="Mobile">
          <NavLink to="/" end className={on}>Home</NavLink>

          <div className={`macc${productsOpen ? " open" : ""}`}>
            <button type="button" className="macc-btn" onClick={() => setProductsOpen((v) => !v)} aria-expanded={productsOpen}>
              Products <ChevronIcon />
            </button>
            {productsOpen && (
              <div className="macc-body">
                <Link to="/products" className="macc-all">All products <ArrowIcon size={14} /></Link>
                {groups.map((g) => {
                  const isOpen = openCat === g.category;
                  return (
                    <div key={g.category} className={`mcat${isOpen ? " open" : ""}`}>
                      <button type="button" className="mcat-btn" onClick={() => setOpenCat(isOpen ? "" : g.category)} aria-expanded={isOpen}>
                        <span className="mm-cat-icon">{categoryIcon(g.category)}</span>
                        <span className="mm-cat-text">
                          <b>{g.category}</b>
                          <small>{g.products.length} products</small>
                        </span>
                        <ChevronIcon />
                      </button>
                      {isOpen && (
                        <div className="mcat-list">
                          {g.products.map((p) => (
                            <Link key={p.id} to={`/products/${productSlug(p)}`} className="mm-item">
                              <Thumb product={p} />
                              <span className="mm-item-text">
                                <b>{p.name}</b>
                                {p.botanicalName && <em>{p.botanicalName}</em>}
                              </span>
                            </Link>
                          ))}
                          <Link to={categoryUrl(g.category)} className="macc-all">View category <ArrowIcon size={14} /></Link>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <p className="mnav-label">Company</p>
          {COMPANY_LINKS.map((l) => <NavLink key={l.to} to={l.to} className={on}>{l.label}</NavLink>)}
          <NavLink to="/oem" className={on}>OEM & Private Label</NavLink>
          <p className="mnav-label">Resources</p>
          {RESOURCE_LINKS.map((l) => <NavLink key={l.to} to={l.to} className={on}>{l.label}</NavLink>)}
          <NavLink to="/contact" className={on}>Contact Us</NavLink>
        </nav>

        <div className="mnav-foot">
          <Link className="btn" to="/contact">Enquire now</Link>
          <a href={`tel:${CONTACT.phoneLink}`}>📞 {CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}>✉️ {CONTACT.email}</a>
        </div>
      </aside>
    </>
  );
}

export default function Navbar() {
  const { pathname, search } = useLocation();
  const { products, categories } = useProducts();
  const groups = useMemo(() => groupByCategory(products, categories), [products, categories]);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Page badalte hi menus band
  const [lastUrl, setLastUrl] = useState(pathname + search);
  if (lastUrl !== pathname + search) {
    setLastUrl(pathname + search);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  return (
    <header className="site">
      <div className="wrap bar">
        <Link className="logo" to="/" aria-label="RS Vediq International home">
          <img src="/images/logo.png" alt="RS Vediq International logo" width="419" height="408" />
        </Link>

        <nav className="main-nav" aria-label="Main">
          <NavLink to="/" end className={on}>Home</NavLink>
          <MegaMenu
            groups={groups}
            total={products.length}
            open={megaOpen}
            onOpen={() => setMegaOpen(true)}
            onClose={() => setMegaOpen(false)}
          />
          <NavDropdown label="Company" links={COMPANY_LINKS} />
          <NavLink to="/oem" className={on}>OEM</NavLink>
          <NavDropdown label="Resources" links={RESOURCE_LINKS} />
          <NavLink to="/contact" className={on}>Contact</NavLink>
          <Link className="btn sm nb" to="/contact">Enquire now</Link>
        </nav>

        <button type="button" className="burger" onClick={() => setMobileOpen(true)} aria-label="Open menu" aria-expanded={mobileOpen}>
          <span /><span /><span />
        </button>
      </div>

      <div className={`mega-scrim${megaOpen ? " show" : ""}`} aria-hidden="true" />
      <MobileMenu open={mobileOpen} groups={groups} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
