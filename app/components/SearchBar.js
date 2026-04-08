"use client";

import { useState, useCallback, useEffect, useRef } from "react";

export default function SearchBar({ onSearch, isLoading }) {
  const [query, setQuery] = useState("");
  const debounceTimer = useRef(null);

  // Debounced search (300ms)
  const debouncedSearch = useCallback(
    (value) => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
      debounceTimer.current = setTimeout(() => {
        if (value.trim()) {
          onSearch(value.trim());
        }
      }, 300);
    },
    [onSearch]
  );

  // Cleanup debounce timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    debouncedSearch(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <svg
          className="search-icon"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          id="search-input"
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder="Search for products on eBay..."
          className="search-input"
          autoFocus
          aria-label="Search products"
        />
        {query && (
          <button
            type="button"
            className="clear-btn"
            onClick={() => {
              setQuery("");
              if (debounceTimer.current) clearTimeout(debounceTimer.current);
            }}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
      <button
        id="search-button"
        type="submit"
        className="search-btn"
        disabled={isLoading || !query.trim()}
      >
        {isLoading ? (
          <span className="spinner" />
        ) : (
          "Search"
        )}
      </button>
    </form>
  );
}
