// Search term ko text ke andar highlight karta hai.
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export default function Highlight({ text, term }) {
  const value = text == null ? "" : String(text);
  const query = (term || "").trim();
  if (!query || !value) return value;

  const parts = value.split(new RegExp(`(${escapeRegExp(query)})`, "ig"));
  return parts.map((part, index) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={index}>{part}</mark>
    ) : (
      part
    )
  );
}
