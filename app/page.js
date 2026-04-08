"use client";

import { useState, useCallback } from "react";
import SearchBar from "./components/SearchBar";
import FilterPanel from "./components/FilterPanel";
import ResultsGrid from "./components/ResultsGrid";
import Pagination from "./components/Pagination";
import LoadingState from "./components/LoadingState";
import ErrorState from "./components/ErrorState";
import EmptyState from "./components/EmptyState";

export default function Home() {
  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchedQuery, setSearchedQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [filters, setFilters] = useState({
    condition: "ALL",
    minPrice: undefined,
    maxPrice: undefined,
  });

  const fetchResults = useCallback(
    async (query, pageNum = 1, currentFilters = filters) => {
      setLoading(true);
      setError(null);
      setSearchedQuery(query);
      setHasSearched(true);

      try {
        const params = new URLSearchParams({ q: query, page: String(pageNum) });
        if (currentFilters.condition && currentFilters.condition !== "ALL") {
          params.set("condition", currentFilters.condition);
        }
        if (currentFilters.minPrice) params.set("minPrice", currentFilters.minPrice);
        if (currentFilters.maxPrice) params.set("maxPrice", currentFilters.maxPrice);

        const response = await fetch(`/api/search?${params.toString()}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to fetch results");
        }

        setResults(data.results);
        setTotal(data.total);
        setHasMore(data.hasMore);
        setPage(pageNum);
      } catch (err) {
        setError(err.message);
        setResults([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    },
    [filters]
  );

  const handleSearch = useCallback(
    (query) => {
      setPage(1);
      fetchResults(query, 1, filters);
    },
    [fetchResults, filters]
  );

  const handlePageChange = useCallback(
    (newPage) => {
      fetchResults(searchedQuery, newPage, filters);
      // Scroll to top of results
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [fetchResults, searchedQuery, filters]
  );

  const handleFilterChange = useCallback(
    (newFilters) => {
      setFilters(newFilters);
      if (searchedQuery) {
        fetchResults(searchedQuery, 1, newFilters);
      }
    },
    [fetchResults, searchedQuery]
  );

  return (
    <main className="app">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="logo">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span>eBay Explorer</span>
          </div>
          <h1 className="hero-title">
            Discover Amazing Deals
          </h1>
          <p className="hero-subtitle">
            Search millions of eBay listings instantly. Find exactly what you&apos;re looking for.
          </p>
          <SearchBar onSearch={handleSearch} isLoading={loading} />
        </div>
      </section>

      {/* Results Section */}
      {hasSearched && (
        <section className="results-section">
          <div className="results-header">
            <FilterPanel
              onFilterChange={handleFilterChange}
              currentFilters={filters}
            />
            {total > 0 && !loading && (
              <p className="results-count">
                Showing results for &ldquo;<strong>{searchedQuery}</strong>&rdquo;
              </p>
            )}
          </div>

          {loading && <LoadingState />}

          {error && !loading && (
            <ErrorState
              message={error}
              onRetry={() => fetchResults(searchedQuery, page, filters)}
            />
          )}

          {!loading && !error && results.length === 0 && hasSearched && (
            <EmptyState query={searchedQuery} />
          )}

          {!loading && !error && results.length > 0 && (
            <>
              <ResultsGrid results={results} />
              <Pagination
                page={page}
                hasMore={hasMore}
                total={total}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </section>
      )}

      {/* Footer */}
      <footer className="footer">
        <p>Built with Next.js · Powered by eBay Browse API</p>
      </footer>
    </main>
  );
}
