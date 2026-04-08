"use client";

import { useState } from "react";

export default function FilterPanel({ onFilterChange, currentFilters }) {
  const [condition, setCondition] = useState(currentFilters?.condition || "ALL");
  const [minPrice, setMinPrice] = useState(currentFilters?.minPrice || "");
  const [maxPrice, setMaxPrice] = useState(currentFilters?.maxPrice || "");
  const [isOpen, setIsOpen] = useState(false);

  const handleApply = () => {
    onFilterChange({
      condition,
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined,
    });
  };

  const handleReset = () => {
    setCondition("ALL");
    setMinPrice("");
    setMaxPrice("");
    onFilterChange({
      condition: "ALL",
      minPrice: undefined,
      maxPrice: undefined,
    });
  };

  return (
    <div className="filter-panel">
      <button
        className="filter-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        id="filter-toggle"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="8" y1="12" x2="20" y2="12" />
          <line x1="12" y1="18" x2="20" y2="18" />
          <circle cx="6" cy="6" r="2" fill="currentColor" />
          <circle cx="10" cy="12" r="2" fill="currentColor" />
          <circle cx="14" cy="18" r="2" fill="currentColor" />
        </svg>
        Filters
        <svg
          className={`chevron ${isOpen ? "chevron-open" : ""}`}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="6,9 12,15 18,9" />
        </svg>
      </button>

      <div className={`filter-content ${isOpen ? "filter-content-open" : ""}`}>
        <div className="filter-group">
          <label className="filter-label">Condition</label>
          <div className="condition-buttons">
            {["ALL", "NEW", "USED"].map((opt) => (
              <button
                key={opt}
                className={`condition-btn ${condition === opt ? "condition-btn-active" : ""}`}
                onClick={() => setCondition(opt)}
                type="button"
              >
                {opt === "ALL" ? "All" : opt === "NEW" ? "New" : "Used"}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <label className="filter-label">Price Range (USD)</label>
          <div className="price-inputs">
            <input
              type="number"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="price-input"
              min="0"
              id="min-price-input"
            />
            <span className="price-separator">—</span>
            <input
              type="number"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="price-input"
              min="0"
              id="max-price-input"
            />
          </div>
        </div>

        <div className="filter-actions">
          <button className="filter-apply-btn" onClick={handleApply} id="apply-filters-btn">
            Apply Filters
          </button>
          <button className="filter-reset-btn" onClick={handleReset} id="reset-filters-btn">
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
