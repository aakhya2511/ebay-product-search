"use client";

export default function EmptyState({ query }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
      </div>
      <h3 className="empty-title">No results found</h3>
      <p className="empty-message">
        We couldn&apos;t find any listings for &ldquo;<strong>{query}</strong>&rdquo;
      </p>
      <ul className="empty-suggestions">
        <li>Check for typos in your search term</li>
        <li>Try using more general keywords</li>
        <li>Remove or adjust any active filters</li>
      </ul>
    </div>
  );
}
