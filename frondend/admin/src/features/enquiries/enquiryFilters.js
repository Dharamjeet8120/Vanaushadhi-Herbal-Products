import { resolveRange } from "../../utils/dateRange";

// URL query defaults (server-side filters)
export const ENQUIRY_QUERY_DEFAULTS = {
  q: "",
  in: "all", // all | name | email | phone | subject | message | product
  status: "", // "" = all, warna NEW / CONTACTED / ...
  date: "", // date preset
  from: "",
  to: "",
  subject: "",
  contact: "", // "" | email | phone | both | no-phone
  sort: "newest",
  page: "1",
  size: "25",
};

export const ENQUIRY_SEARCH_IN = [
  { value: "all", label: "All fields" },
  { value: "name", label: "Name" },
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "subject", label: "Subject" },
  { value: "message", label: "Message" },
  { value: "product", label: "Product" },
];

export const CONTACT_OPTIONS = [
  { value: "", label: "Any" },
  { value: "both", label: "Email + phone" },
  { value: "email", label: "Has email" },
  { value: "phone", label: "Has phone" },
  { value: "no-phone", label: "No phone" },
];

export const ENQUIRY_SORTS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "name-asc", label: "Name A → Z" },
  { value: "name-desc", label: "Name Z → A" },
  { value: "subject-asc", label: "Subject A → Z" },
  { value: "status", label: "Status" },
];

function isoDay(date) {
  if (!date) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** URL query -> backend /enquiries/admin/search params */
export function toApiParams(query) {
  const range = resolveRange(query.date, query.from, query.to);
  return {
    q: query.q.trim(),
    field: query.in,
    status: query.status,
    subject: query.subject,
    contact: query.contact,
    from: isoDay(range.from),
    to: isoDay(range.to),
    sort: query.sort,
    page: query.page,
    size: query.size,
  };
}

export function initials(name) {
  const parts = (name || "").toString().trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

export function whatsappLink(phone) {
  let digits = (phone || "").toString().replace(/\D/g, "");
  if (digits.length === 10) digits = `91${digits}`;
  return digits.length >= 10 ? `https://wa.me/${digits}` : "";
}
