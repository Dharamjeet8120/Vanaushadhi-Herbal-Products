// Client-side paging. page 1 se shuru hota hai; galat page number apne aap
// sahi range mein aa jaata hai.
export function paginate(items, page, pageSize) {
  const size = Math.max(1, Number(pageSize) || 10);
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / size));
  const current = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const startIndex = (current - 1) * size;

  return {
    pageItems: items.slice(startIndex, startIndex + size),
    page: current,
    pageSize: size,
    total,
    totalPages,
    startIndex,
  };
}
