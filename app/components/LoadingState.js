"use client";

export default function LoadingState() {
  return (
    <div className="loading-state">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="skeleton-card" style={{ animationDelay: `${i * 0.1}s` }}>
          <div className="skeleton-image shimmer" />
          <div className="skeleton-content">
            <div className="skeleton-line skeleton-title shimmer" />
            <div className="skeleton-line skeleton-short shimmer" />
            <div className="skeleton-footer">
              <div className="skeleton-line skeleton-price shimmer" />
              <div className="skeleton-line skeleton-seller shimmer" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
