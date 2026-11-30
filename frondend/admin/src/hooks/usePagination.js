import { useState } from "react";

/**
 * Client-side paging for a list.
 * Page 1 par wapas jaane ke liye filter badalte waqt resetPage() call karein.
 */
export default function usePagination(items, initialPageSize = 10) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSizeState] = useState(initialPageSize);

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const pageItems = items.slice(startIndex, startIndex + pageSize);

  return {
    pageItems,
    page: currentPage,
    pageSize,
    total,
    totalPages,
    startIndex,
    setPage,
    resetPage: () => setPage(1),
    setPageSize: (size) => {
      setPageSizeState(size);
      setPage(1);
    },
  };
}
