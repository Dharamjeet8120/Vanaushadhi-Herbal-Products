import { API_BASE_URL } from "../config";

export class NetworkError extends Error {}

// POST /api/enquiries  { name, email, phone, subject, message, productId, productName, sourcePage }
// 201 -> saved enquiry. 400 -> { error, fields: { email: "..." } }.
export async function submitEnquiry(payload) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    throw new NetworkError("Backend not reachable");
  }

  const data = await response.json().catch(() => null);

  if (response.status === 429) {
    throw new Error(data?.error || "Too many enquiries from your network. Please wait a few minutes and try again.");
  }

  if (!response.ok) {
    const fields = data?.fields
      ? Object.entries(data.fields)
          .map(([field, message]) => `${field}: ${message}`)
          .join(", ")
      : "";
    throw new Error(
      fields || data?.error || `Could not send the enquiry (${response.status}).`
    );
  }

  return data;
}
