import { useEffect } from "react";

const SITE = "RS Vediq International";
const DEFAULT_DESCRIPTION =
  "RS Vediq International supplies Ayurvedic herbs, herbal powders and botanicals from India to wholesalers, brands and manufacturers.";

function setDescription(text) {
  let tag = document.querySelector('meta[name="description"]');
  if (!tag) {
    tag = document.createElement("meta");
    tag.name = "description";
    document.head.appendChild(tag);
  }
  tag.content = text;
}

// usePageTitle("About Us")  -> "About Us | RS Vediq International"
// usePageTitle("Neem Powder | ...", { exact: true, description: "..." })
//   -> uses the title as written (for the product's Meta Title / Meta Description)
export function usePageTitle(title, { exact = false, description } = {}) {
  useEffect(() => {
    if (exact && title) document.title = title;
    else document.title = title ? `${title} | ${SITE}` : `${SITE} | Herbal Powders & Extracts`;
    setDescription(description || DEFAULT_DESCRIPTION);
  }, [title, exact, description]);
}
