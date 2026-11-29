import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CATEGORIES, itemPath } from "../data/categories";
import { slugify } from "../utils/slug";
import EnquiryModal from "./EnquiryModal";
import "../assets/css/navbar.css";

const PRODUCT_PREFIXES = [
  "/our-products",
  "/product/",
  ...CATEGORIES.map((category) => category.path),
];

// Product menu is generated from the shared category data.
const PRODUCT_MENU = [
  {
    label: "Herbal",
    sub: CATEGORIES.map((category) => ({
      label: category.label,
      href: category.path,
      sub: [
        ...category.items.map((item) => ({
          label: item,
          href: itemPath(category, item),
        })),
        ...(category.otherLabel
          ? [
              {
                label: category.otherLabel,
                href: `${category.path}/${slugify(category.otherLabel)}`,
              },
            ]
          : []),
      ],
    })),
  },
];

const LINKS = [
  { label: "Home", href: "/", isActive: (path) => path === "/" },
  { label: "About Us", href: "/about-us", prefixes: ["/about-us"] },
  {
    label: "Our Products",
    href: "/our-products",
    sub: PRODUCT_MENU,
    prefixes: PRODUCT_PREFIXES,
  },
  { label: "OEM", href: "/oem", prefixes: ["/oem"] },
  { label: "Our R&D", href: "/our-rd", prefixes: ["/our-rd"] },
  { label: "Contact Us", href: "/contact-us", prefixes: ["/contact-us"] },
];

function isLinkActive(item, pathname) {
  if (item.isActive) return item.isActive(pathname);
  return (item.prefixes || []).some((prefix) =>
    pathname.startsWith(prefix)
  );
}

function DropdownItems({ items, onSelect, level = 1 }) {
  const [openSubmenu, setOpenSubmenu] = useState(null);

  const toggle = (label) =>
    setOpenSubmenu((current) => (current === label ? null : label));

  return (
    <>
      {items.map((item) => {
        const hasSubmenu = Boolean(item.sub?.length);
        const isOpen = openSubmenu === item.label;
        const isLongList = (item.sub?.length || 0) > 8;

        return (
          <div
            className={`hnav-subitem ${isOpen ? "submenu-open" : ""}`}
            key={item.href || item.label}
          >
            <div className="hnav-subrow">
              {item.href ? (
                <Link
                  className="hnav-sublink"
                  to={item.href}
                  onClick={() => onSelect?.(item)}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  className="hnav-sublink"
                  href="#"
                  role="button"
                  onClick={(event) => {
                    event.preventDefault();
                    toggle(item.label);
                  }}
                >
                  {item.label}
                </a>
              )}

              {hasSubmenu && (
                <button
                  type="button"
                  className="hnav-submenu-toggle"
                  aria-label={`${isOpen ? "Close" : "Open"} ${item.label} submenu`}
                  aria-expanded={isOpen}
                  onClick={() => toggle(item.label)}
                >
                  <span className="plus" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
              )}
            </div>

            {hasSubmenu && isOpen && (
              <div
                className={[
                  "hnav-drop",
                  "nested",
                  `level-${level + 1}`,
                  isLongList ? "products-two-column" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <DropdownItems
                  items={item.sub}
                  onSelect={onSelect}
                  level={level + 1}
                />
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const headerRef = useRef(null);

  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const closeMenus = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  // Close open dropdowns on outside click or Escape.
  useEffect(() => {
    if (!openMenu) return;

    const handlePointer = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setOpenMenu(null);
      }
    };
    const handleKey = (event) => {
      if (event.key === "Escape") setOpenMenu(null);
    };

    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [openMenu]);

  const handleSearch = (event) => {
    event.preventDefault();
    const term = query.trim();
    if (!term) return;

    navigate(`/our-products?q=${encodeURIComponent(term)}`);
    closeMenus();
  };

  return (
    <header className="hnav" ref={headerRef}>
      <div className="hnav-top">
        <Link to="/" className="hnav-logo" onClick={closeMenus}>
          <img src="/image/logo.png" alt="R.S. Vediq International" />
        </Link>

        <div className="hnav-top-actions">
          <form
            className="hnav-searchbar"
            onSubmit={handleSearch}
            role="search"
          >
            <input
              type="search"
              name="search"
              placeholder="Search products..."
              aria-label="Search products"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit">Search</button>
          </form>

          <button
            type="button"
            className="hnav-enquire"
            onClick={() => setEnquiryOpen(true)}
          >
            Enquire Now
          </button>
        </div>
      </div>

      <div className="hnav-bottom">
        <button
          type="button"
          className="hnav-burger"
          onClick={() => setMobileOpen((previous) => !previous)}
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? "✕" : "☰"}
        </button>

        <nav
          className={`hnav-links ${mobileOpen ? "open" : ""}`}
          aria-label="Main navigation"
        >
          {LINKS.map((item) => {
            const hasSubmenu = Boolean(item.sub?.length);
            const isOpen = openMenu === item.label;
            const linkClass = `hnav-link ${
              isLinkActive(item, pathname) ? "active" : ""
            }`;

            return (
              <div
                className="hnav-item"
                key={item.label}
                onMouseLeave={() => {
                  if (hasSubmenu) setOpenMenu(null);
                }}
              >
                {hasSubmenu ? (
                  <div className="hnav-main-row">
                    <Link
                      className={linkClass}
                      to={item.href}
                      onClick={closeMenus}
                    >
                      {item.label}
                    </Link>

                    <button
                      type="button"
                      className="hnav-menu-toggle"
                      aria-label={`${isOpen ? "Close" : "Open"} ${item.label} menu`}
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenMenu((current) =>
                          current === item.label ? null : item.label
                        )
                      }
                    >
                      <span className="plus" aria-hidden="true">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                  </div>
                ) : (
                  <Link
                    className={linkClass}
                    to={item.href}
                    onClick={closeMenus}
                  >
                    {item.label}
                  </Link>
                )}

                {hasSubmenu && isOpen && (
                  <div className="hnav-drop root-dropdown">
                    <DropdownItems
                      items={item.sub}
                      onSelect={closeMenus}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {enquiryOpen && (
        <EnquiryModal onClose={() => setEnquiryOpen(false)} />
      )}
    </header>
  );
}
