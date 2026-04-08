"use client";

export default function Pagination({ page, hasMore, total, onPageChange }) {
  if (!total || total === 0) return null;

  const totalPages = Math.ceil(total / 20);

  return (
    <div className="pagination">
      <button
        className="pagination-btn"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        id="prev-page-btn"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="15,18 9,12 15,6" />
        </svg>
        Previous
      </button>

      <span className="pagination-info">
        Page <strong>{page}</strong> of <strong>{totalPages}</strong>
        <span className="pagination-total">({total.toLocaleString()} results)</span>
      </span>

      <button
        className="pagination-btn"
        onClick={() => onPageChange(page + 1)}
        disabled={!hasMore}
        id="next-page-btn"
      >
        Next
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="9,6 15,12 9,18" />
        </svg>
      </button>
    </div>
  );
}
