// Backend errors look like { error: "message", fields: { name: "must not be blank" } }.
export function getApiError(err, fallback) {
  const data = err?.response?.data;
  if (!data) return fallback;

  const fields = data.fields
    ? Object.entries(data.fields)
        .map(([field, message]) => `${field}: ${message}`)
        .join(", ")
    : "";

  if (fields) return `${data.error || "Validation failed"} (${fields})`;
  return data.error || data.message || fallback;
}
