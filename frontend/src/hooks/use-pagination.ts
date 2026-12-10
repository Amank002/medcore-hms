"use client";

import { useState } from "react";

interface UsePaginationProps {
  initialPage?: number;
  initialLimit?: number;
  totalItems: number;
}

export function usePagination({
  initialPage = 1,
  initialLimit = 10,
  totalItems,
}: UsePaginationProps) {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);

  const totalPages = Math.max(1, Math.ceil(totalItems / limit));

  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * limit;
  const endIndex = Math.min(startIndex + limit, totalItems);

  const nextPage = () => {
    setPage((prev) => Math.min(prev + 1, totalPages));
  };

  const previousPage = () => {
    setPage((prev) => Math.max(prev - 1, 1));
  };

  const changeLimit = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const goToPage = (newPage: number) => {
    setPage(Math.max(1, Math.min(newPage, totalPages)));
  };

  return {
    page: currentPage,
    limit,
    totalItems,
    totalPages,
    startIndex,
    endIndex,
    nextPage,
    previousPage,
    changeLimit,
    goToPage,
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > 1,
  };
}
