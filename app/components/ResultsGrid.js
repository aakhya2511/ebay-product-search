"use client";

export default function ResultsGrid({ results }) {
  if (!results || results.length === 0) return null;

  return (
    <div className="results-grid">
      {results.map((item, index) => (
        <a
          key={item.id || index}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="result-card"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <div className="card-image-wrapper">
            {item.image ? (
              <img
                src={item.image}
                alt={item.title}
                className="card-image"
                loading="lazy"
              />
            ) : (
              <div className="card-image-placeholder">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21,15 16,10 5,21" />
                </svg>
              </div>
            )}
            <span className={`condition-badge ${item.condition?.toLowerCase().includes("new") ? "badge-new" : "badge-used"}`}>
              {item.condition}
            </span>
          </div>
          <div className="card-content">
            <h3 className="card-title">{item.title}</h3>
            <div className="card-footer">
              <span className="card-price">{item.price}</span>
              <span className="card-seller">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                {item.seller}
              </span>
            </div>
          </div>
          <div className="card-hover-overlay">
            <span>View on eBay →</span>
          </div>
        </a>
      ))}
    </div>
  );
}
