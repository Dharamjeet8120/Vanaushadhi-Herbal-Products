import { useEffect, useState } from "react";
import { API_BASE_URL, CONTACT } from "../config";
import { resolveMapEmbed } from "../utils/mapEmbed";

// Company details (address, phone, email...) admin panel → Website → Company details se aati hain.
// Backend na mile to neeche wali default details dikhti hain.
const DEFAULTS = {
  companyName: "RS Vediq International",
  tagline: "Global Trade Endless Possibilities",
  address:
    "Office No. 06, 1st Floor, Mukundam Muni Ram Complex, Sector Pi-1, Achhar, Greater Noida, Gautam Buddha Nagar, Uttar Pradesh 201306, India",
  phone: CONTACT.phone,
  alternatePhone: "",
  whatsapp: CONTACT.phone,
  email: CONTACT.email,
  workingHours: "",
  mapUrl: "",
  mapEmbedUrl: "",
  gstNumber: "",
  iecNumber: "",
};

// +91 lagakar call / WhatsApp link banata hai (10 digit Indian number ho to)
function intl(number) {
  const digits = String(number || "").replace(/\D/g, "");
  if (!digits) return "";
  return digits.length === 10 ? `91${digits}` : digits;
}

function shape(raw) {
  const merged = { ...DEFAULTS };
  Object.keys(DEFAULTS).forEach((k) => {
    if (raw && typeof raw[k] === "string" && raw[k].trim()) merged[k] = raw[k].trim();
  });
  const wa = merged.whatsapp || merged.phone;
  const showMap = !raw || raw.showMap !== false;
  return {
    ...merged,
    phoneLink: merged.phone ? `+${intl(merged.phone)}` : "",
    alternatePhoneLink: merged.alternatePhone ? `+${intl(merged.alternatePhone)}` : "",
    whatsappLink: wa ? `https://wa.me/${intl(wa)}` : "",
    showMap,
    mapEmbed: showMap ? resolveMapEmbed(merged) : "",
    mapLink:
      merged.mapUrl ||
      (merged.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(merged.address)}` : ""),
  };
}

let current = shape(null);
let request = null;
const listeners = new Set();

function load() {
  if (!request) {
    request = fetch(`${API_BASE_URL}/api/settings`, { signal: AbortSignal.timeout(8000) })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) {
          current = shape(data);
          listeners.forEach((fn) => fn(current));
        }
      })
      .catch(() => {});
  }
  return request;
}

/** { companyName, tagline, address, phone, phoneLink, email, whatsappLink, mapLink, workingHours, ... } */
export function useCompany() {
  const [company, setCompany] = useState(current);
  useEffect(() => {
    listeners.add(setCompany);
    load();
    return () => listeners.delete(setCompany);
  }, []);
  return company;
}
