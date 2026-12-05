import { useEffect, useState } from "react";
import { API_BASE_URL, CONTACT } from "../config";
import { createLiveResource } from "../utils/liveResource";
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

const FALLBACK = shape(null);

const settings = createLiveResource(() =>
  fetch(`${API_BASE_URL}/api/settings`, { cache: "no-store", signal: AbortSignal.timeout(20000) })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => (data ? shape(data) : null))
    .catch(() => null)
);

/** { companyName, tagline, address, phone, phoneLink, email, whatsappLink, mapLink, workingHours, ... } */
export function useCompany() {
  const [company, setCompany] = useState(() => settings.get().data || FALLBACK);
  useEffect(() => settings.subscribe((s) => setCompany(s.data || FALLBACK)), []);
  return company;
}
