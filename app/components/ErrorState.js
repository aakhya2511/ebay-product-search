"use client";

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="error-state">
      <div className="error-icon">
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      </div>
      <h3 className="error-title">Something went wrong</h3>
      <p className="error-message">{message || "An unexpected error occurred while fetching results."}</p>
      {onRetry && (
        <button className="error-retry-btn" onClick={onRetry} id="retry-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="23,4 23,10 17,10" />
            <path d="M20.49,15a9,9,0,1,1-2.12-9.36L23,10" />
          </svg>
          Try Again
        </button>
      )}
    </div>
  );
}
