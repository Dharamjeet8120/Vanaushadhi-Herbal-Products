// Date filters ke helpers. <input type="date"> ki value "2026-11-29" hoti hai.

export const DATE_PRESETS = [
  { value: "", label: "Any time" },
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "month", label: "This month" },
  { value: "lastmonth", label: "Last month" },
  { value: "custom", label: "Custom range" },
];

function startOfDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function endOfDay(date) {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d;
}

export function toDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** preset + custom from/to se { from: Date|null, to: Date|null } banata hai */
export function resolveRange(preset, from, to, now = new Date()) {
  const today = startOfDay(now);
  const days = (n) => {
    const d = new Date(today);
    d.setDate(d.getDate() - n);
    return d;
  };

  switch (preset) {
    case "today":
      return { from: today, to: endOfDay(today) };
    case "yesterday":
      return { from: days(1), to: endOfDay(days(1)) };
    case "7d":
      return { from: days(6), to: endOfDay(today) };
    case "30d":
      return { from: days(29), to: endOfDay(today) };
    case "month":
      return {
        from: new Date(today.getFullYear(), today.getMonth(), 1),
        to: endOfDay(today),
      };
    case "lastmonth":
      return {
        from: new Date(today.getFullYear(), today.getMonth() - 1, 1),
        to: endOfDay(new Date(today.getFullYear(), today.getMonth(), 0)),
      };
    case "custom":
      return {
        from: from ? new Date(`${from}T00:00:00`) : null,
        to: to ? new Date(`${to}T23:59:59.999`) : null,
      };
    default:
      return { from: null, to: null };
  }
}

export function inRange(value, range) {
  if (!range.from && !range.to) return true;
  const date = toDate(value);
  if (!date) return false;
  if (range.from && date < range.from) return false;
  if (range.to && date > range.to) return false;
  return true;
}

export function presetLabel(value) {
  return DATE_PRESETS.find((p) => p.value === value)?.label || value;
}

/** "2 hours ago" type relative text */
export function timeAgo(value, now = new Date()) {
  const date = toDate(value);
  if (!date) return "";
  const seconds = Math.round((now - date) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;
  const daysAgo = Math.round(hours / 24);
  if (daysAgo < 30) return `${daysAgo} day${daysAgo > 1 ? "s" : ""} ago`;
  const months = Math.round(daysAgo / 30);
  if (months < 12) return `${months} month${months > 1 ? "s" : ""} ago`;
  const years = Math.round(months / 12);
  return `${years} year${years > 1 ? "s" : ""} ago`;
}
