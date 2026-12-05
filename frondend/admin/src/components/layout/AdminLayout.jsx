import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

import { ROUTES } from "../../config/constants";
import useLogout from "../../hooks/useLogout";
import useTheme from "../../hooks/useTheme";
import { getUsername } from "../../services/authStorage";
import {
  AwardIcon,
  BoxIcon,
  GlobeIcon,
  HelpIcon,
  ImageIcon,
  LeafIcon,
  PhoneIcon,
  ChevronDownIcon,
  CloseIcon,
  GridIcon,
  ListIcon,
  LogoutIcon,
  MenuIcon,
  MessageIcon,
  MoonIcon,
  PlusIcon,
  SunIcon,
  TagIcon,
} from "../common/Icons";
import "../../styles/layout.css";

// Sidebar menu. "children" wala item ek group banta hai (jaise Products).
const NAV_ITEMS = [
  { to: ROUTES.dashboard, label: "Dashboard", Icon: GridIcon },
  {
    key: "products",
    label: "Products",
    Icon: BoxIcon,
    match: "/products",
    children: [
      { to: ROUTES.productAdd, label: "Add Product", Icon: PlusIcon },
      { to: ROUTES.products, label: "Product List", Icon: ListIcon },
      { to: ROUTES.categories, label: "Categories", Icon: TagIcon },
    ],
  },
  { to: ROUTES.enquiries, label: "Enquiries", Icon: MessageIcon },
  {
    key: "website",
    label: "Website",
    Icon: GlobeIcon,
    match: "/website",
    children: [
      { to: ROUTES.webHerbGuide, label: "Herb Guide", Icon: LeafIcon },
      { to: ROUTES.webFaqs, label: "FAQs", Icon: HelpIcon },
      { to: ROUTES.webCertifications, label: "Certifications", Icon: AwardIcon },
      { to: ROUTES.webOem, label: "OEM Gallery", Icon: ImageIcon },
      { to: ROUTES.webSettings, label: "Company details", Icon: PhoneIcon },
    ],
  },
];

// Top bar ka title / breadcrumb
function getPageMeta(pathname) {
  if (pathname === ROUTES.productAdd) return ["Products", "Add Product"];
  if (pathname === ROUTES.categories) return ["Products", "Categories"];
  if (/^\/products\/[^/]+\/edit$/.test(pathname)) return ["Products", "Edit Product"];
  if (pathname.startsWith(ROUTES.products)) return ["Products", "Product List"];
  if (pathname.startsWith(ROUTES.enquiries)) return ["Enquiries", "All Enquiries"];
  if (pathname === ROUTES.webHerbGuide) return ["Website", "Herb Guide"];
  if (pathname === ROUTES.webFaqs) return ["Website", "FAQs"];
  if (pathname === ROUTES.webCertifications) return ["Website", "Certifications"];
  if (pathname === ROUTES.webOem) return ["Website", "OEM Gallery"];
  if (pathname === ROUTES.webSettings) return ["Website", "Company details"];
  return ["Overview", "Dashboard"];
}

const linkClass = ({ isActive }) => (isActive ? "side-link active" : "side-link");

function NavGroup({ item, pathname }) {
  const isInside = pathname.startsWith(item.match);
  // Products menu by default khula rehta hai; user chahe to band kar sakta hai
  const [expanded, setExpanded] = useState(true);

  return (
    <div className={`side-group${expanded ? " open" : ""}${isInside ? " inside" : ""}`}>
      <button
        type="button"
        className="side-link side-group-toggle"
        aria-expanded={expanded}
        onClick={() => setExpanded((value) => !value)}
      >
        <item.Icon width={19} height={19} />
        <span>{item.label}</span>
        <ChevronDownIcon className="side-caret" width={16} height={16} />
      </button>

      <div className="side-sub">
        {item.children.map((child) => (
          <NavLink key={child.to} to={child.to} end className={linkClass}>
            <child.Icon width={16} height={16} />
            <span>{child.label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
}

// Login ke baad ke saare pages is layout ke andar khulte hain
export default function AdminLayout() {
  const logout = useLogout();
  const username = getUsername();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [section, title] = getPageMeta(pathname);
  const { theme, toggle: toggleTheme } = useTheme();

  // Page badalne par mobile menu band
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="admin-shell">
      <aside className={`sidebar${mobileOpen ? " sidebar--open" : ""}`} aria-label="Sidebar">
        <div className="sidebar-head">
          <Link to={ROUTES.dashboard} className="admin-brand">
            <span className="admin-brand-icon">V</span>
            <span className="admin-brand-text">
              <strong>Vanaushadhi</strong>
              <small>Admin Console</small>
            </span>
          </Link>
          <button
            type="button"
            className="icon-btn sidebar-close"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          >
            <CloseIcon width={20} height={20} />
          </button>
        </div>

        <nav className="side-nav" aria-label="Main navigation">
          <p className="side-label">Menu</p>
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <NavGroup key={item.key} item={item} pathname={pathname} />
            ) : (
              <NavLink key={item.to} to={item.to} end className={linkClass}>
                <item.Icon width={19} height={19} />
                <span>{item.label}</span>
              </NavLink>
            )
          )}
        </nav>

        <div className="sidebar-foot">
          <Link to={ROUTES.productAdd} className="sidebar-cta">
            <PlusIcon width={18} height={18} />
            New product
          </Link>
          <div className="sidebar-user">
            <span className="admin-avatar">{username.charAt(0).toUpperCase()}</span>
            <span className="sidebar-user-text">
              <strong>{username}</strong>
              <small>Administrator</small>
            </span>
            <button
              type="button"
              className="icon-btn"
              onClick={logout}
              aria-label="Logout"
              title="Logout"
            >
              <LogoutIcon width={18} height={18} />
            </button>
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <div className="sidebar-backdrop" onClick={() => setMobileOpen(false)} />
      )}

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            type="button"
            className="icon-btn menu-btn"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <MenuIcon width={22} height={22} />
          </button>

          <div className="topbar-title">
            <span>{section}</span>
            <strong>{title}</strong>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="icon-btn theme-btn"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
            >
              {theme === "dark" ? <SunIcon width={19} height={19} /> : <MoonIcon width={19} height={19} />}
            </button>
            <span className="admin-avatar" title={username}>
              {username.charAt(0).toUpperCase()}
            </span>
            <button type="button" className="admin-logout" onClick={logout}>
              <LogoutIcon width={17} height={17} />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
