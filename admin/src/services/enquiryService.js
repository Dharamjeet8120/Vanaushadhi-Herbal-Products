import api from "./api";
import { extractList } from "../utils/extractList";

// Status pipeline (backend enum EnquiryStatus)
export const ENQUIRY_STATUSES = [
  { value: "NEW", label: "New", tone: "amber" },
  { value: "CONTACTED", label: "Contacted", tone: "blue" },
  { value: "QUOTED", label: "Quoted", tone: "purple" },
  { value: "CLOSED", label: "Closed", tone: "green" },
  { value: "SPAM", label: "Spam", tone: "gray" },
];

export function statusMeta(value) {
  return ENQUIRY_STATUSES.find((s) => s.value === value) || ENQUIRY_STATUSES[0];
}

/** Purana endpoint — poori list (dashboard fallback) */
export async function fetchEnquiries() {
  const response = await api.get("/enquiries");
  return extractList(response.data);
}

/**
 * Server-side search + paging.
 * params: { q, field, status, subject, contact, from, to, productId, sort, page, size }
 * Returns { content, page, size, totalElements, totalPages }
 */
export async function searchEnquiries(params) {
  const response = await api.get("/enquiries/admin/search", { params: clean(params) });
  return response.data;
}

export async function exportEnquiries(params) {
  const { page, size, ...rest } = params; // eslint-disable-line no-unused-vars
  const response = await api.get("/enquiries/admin/export", { params: clean(rest) });
  return extractList(response.data);
}

/** { total, byStatus: { NEW: 3, ... }, today, week, month } */
export async function fetchEnquiryStats() {
  const response = await api.get("/enquiries/admin/stats");
  return response.data;
}

/** [{ name, count }] */
export async function fetchEnquirySubjects() {
  const response = await api.get("/enquiries/admin/subjects");
  return Array.isArray(response.data) ? response.data : [];
}

/** { status?, adminNotes? } */
export async function updateEnquiry(id, changes) {
  const response = await api.patch(`/enquiries/${id}`, changes);
  return response.data;
}

export function deleteEnquiry(id) {
  return api.delete(`/enquiries/${id}`);
}

/** action: "status" (value = NEW/...) | "delete" */
export async function bulkEnquiries(ids, action, value) {
  const response = await api.post("/enquiries/admin/bulk", { ids, action, value });
  return response.data;
}

// Khaali params URL mein na jaayein
function clean(params) {
  return Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== "" && v !== null && v !== undefined)
  );
}
