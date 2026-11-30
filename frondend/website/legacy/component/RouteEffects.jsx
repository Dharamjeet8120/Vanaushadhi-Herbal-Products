import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_NAME = "R.S. Vediq International";

const TITLES = {
  "/": "Ayurvedic Powders, Herbal Extracts & Natural Oils",
  "/about-us": "About Us",
  "/company-overview": "Company Overview",
  "/our-vision": "Our Vision",
  "/our-rd": "Our R&D",
  "/our-products": "Our Products",
  "/contact-us": "Contact Us",
  "/oem": "OEM & Private Label",
  "/herbal-powders": "Herbal Powders & Extracts",
  "/natural-oils": "Natural Oils",
  "/ayurvedic-lifestyle-products": "Ayurvedic Lifestyle Products",
};

// Scrolls to the top (or to #anchor) and updates the tab title
// whenever the route changes.
export default function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    const base = "/" + pathname.split("/")[1];
    const title = TITLES[pathname] || (pathname.startsWith("/product/") ? "Product Details" : TITLES[base]);
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  }, [pathname]);

  return null;
}
