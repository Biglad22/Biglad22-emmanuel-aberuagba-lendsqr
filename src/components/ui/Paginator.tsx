import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

type PaginationProps = {
  page: number;
  totalPages: number;
  setPage: (page: number) => void;
};

export default function Pagination({ page, totalPages, setPage }: PaginationProps) {

  // Helper to build page numbers like: 1 2 3 ... 15 16
  const buildPages = () => {
    const pages: (number | string)[] = [];

    if (totalPages <= 6) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      pages.push(2);

      if (page > 4) pages.push("...");
      
      const start = Math.max(3, page - 1);
      const end = Math.min(totalPages - 2, page + 1);

      for (let i = start; i <= end; i++) pages.push(i);

      if (page < totalPages - 3) pages.push("...");

      pages.push(totalPages - 1);
      pages.push(totalPages);
    }

    return pages;
  };

  const pages = buildPages();

  return (
    <div className="mt-s4 flex items-center pb-s6 justify-end gap-s1 medium-emphasis-text">

      {/* Previous Button */}
      <button
        className="h-s6 w-s6 flex items-center justify-center rounded bg-border disabled:bg-border-low disabled:text-text"
        onClick={() => setPage(Math.max(1, page - 1))}
        disabled={page <= 1}
      >
        <FontAwesomeIcon icon={faChevronLeft} />
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-s1">
        {pages.map((p, index) =>
          p === "..." ? (
            <span key={index} className="px-2">…</span>
          ) : (
            <button
              key={index}
              onClick={() => setPage(Number(p))}
              className={`h-s6 w-s6 flex items-center justify-center rounded ${
                p === page
                  ? "strong-text"
                  : "medium-emphasis-text"
              }`}
            >
              {p}
            </button>
          )
        )}
      </div>

      {/* Next Button */}
      <button
        className="h-s6 w-s6 flex items-center justify-center text-accent rounded bg-border disabled:bg-border-low disabled:text-text"
        onClick={() => setPage(Math.min(totalPages, page + 1))}
        disabled={page >= totalPages}
      >
        <FontAwesomeIcon icon={faChevronRight} />
      </button>
    </div>
  );
}
