// Filtered list ko CSV file mein download karta hai (Excel mein khul jaati hai).
function escapeCell(value) {
  if (value === null || value === undefined) return "";
  const text = String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/**
 * @param fileName  "products.csv"
 * @param columns   [{ label: "Name", value: (row) => row.name }]
 * @param rows      data array
 */
export function downloadCsv(fileName, columns, rows) {
  const header = columns.map((column) => escapeCell(column.label)).join(",");
  const lines = rows.map((row) =>
    columns.map((column) => escapeCell(column.value(row))).join(",")
  );

  // BOM taaki Excel Hindi / special characters sahi dikhaye
  const blob = new Blob(["﻿" + [header, ...lines].join("\r\n")], {
    type: "text/csv;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function todayStamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
