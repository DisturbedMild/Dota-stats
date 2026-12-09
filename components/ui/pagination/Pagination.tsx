"use client";

import React from "react";

import { DOTS, usePagination } from "@/common/hooks/usePagination";
import { cn } from "@/common/utils/cn";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";

type PaginationProps = {
  onPageChange: (page: number) => void;
  totalCount: number;
  siblingCount: number;
  currentPage: number;
  pageSize: number;
};

const Pagination = (props: PaginationProps) => {
  const {
    onPageChange,
    totalCount,
    siblingCount = 1,
    currentPage,
    pageSize,
  } = props;

  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize,
  });

  // If there are less than 2 times in pagination range we shall not render the component
  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  const lastPage = paginationRange[paginationRange.length - 1];

  const pageButton =
    "inline-flex h-8 min-w-8 items-center justify-center rounded-md px-2 text-sm transition-colors";

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-1 py-3">
      <button
        type="button"
        className={cn(pageButton, "text-muted hover:bg-hover hover:text-fg disabled:opacity-40 disabled:hover:bg-transparent")}
        disabled={currentPage === 1}
        onClick={onPrevious}
        aria-label="Previous page"
      >
        <ChevronLeftIcon />
      </button>

      {paginationRange?.map((pageNumber, index) =>
        pageNumber === DOTS ? (
          <span key={`dots-${index}`} className={cn(pageButton, "text-subtle")}>
            &#8230;
          </span>
        ) : (
          <button
            type="button"
            key={pageNumber}
            aria-current={pageNumber === currentPage ? "page" : undefined}
            className={cn(
              pageButton,
              pageNumber === currentPage
                ? "bg-brand font-semibold text-white"
                : "text-muted hover:bg-hover hover:text-fg",
            )}
            onClick={() => onPageChange(Number(pageNumber))}
          >
            {pageNumber}
          </button>
        ),
      )}

      <button
        type="button"
        className={cn(pageButton, "text-muted hover:bg-hover hover:text-fg disabled:opacity-40 disabled:hover:bg-transparent")}
        disabled={currentPage === lastPage}
        onClick={onNext}
        aria-label="Next page"
      >
        <ChevronRightIcon />
      </button>
    </nav>
  );
};

export default Pagination;
