import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getThreads } from "../services/threads.service";
import { useDebounce } from "../hooks/useDebounce";
import SearchBar from "./SearchBar";
import SortDropdown from "./SortDropdown";
import "./ThreadList.css";

/**
 * ThreadList component - displays threads with search and sort filtering
 * 
 * Flow:
 * Search/Sort state → queryKey → queryFn → Axios params → Express → req.query
 * 
 * @returns {JSX.Element}
 */
const ThreadList = () => {
  // State for search and sort
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

  // Debounce search only (NOT sort)
  const debouncedSearch = useDebounce(search, 300);

  // Dynamic queryKey with filters
  const queryKey = ["threads", { search: debouncedSearch, sort }];

  // useQuery with keepPreviousData for smooth transitions
  const { data, isLoading, isError, error } = useQuery({
    queryKey,
    queryFn: ({ queryKey }) => {
      // Pass filters from queryKey to getThreads
      const filters = queryKey[1];
      return getThreads(filters);
    },
    placeholderData: (previousData) => previousData, // keepPreviousData
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const threads = data || [];

  return (
    <div className="thread-list-container">
      <h1>Discussion Threads</h1>

      {/* Filter Controls */}
      <div className="filters">
        <SearchBar value={search} onChange={setSearch} />
        <SortDropdown value={sort} onChange={setSort} />
      </div>

      {/* Loading State */}
      {isLoading && <p className="loading">Loading threads...</p>}

      {/* Error State */}
      {isError && (
        <div className="error">
          <p>Error loading threads: {error?.message}</p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !isError && threads.length === 0 && (
        <p className="no-threads">No threads found. Try adjusting your filters.</p>
      )}

      {/* Threads List */}
      {!isLoading && !isError && threads.length > 0 && (
        <div className="threads">
          {threads.map((thread) => (
            <div key={thread.id} className="thread-card">
              <h3>{thread.title}</h3>
              <p className="thread-description">{thread.description}</p>
              <div className="thread-meta">
                <span className="author">By {thread.author}</span>
                <span className="date">
                  {new Date(thread.createdAt).toLocaleDateString()}
                </span>
                {thread.views && <span className="views">{thread.views} views</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Debug Info - Query Parameters Display */}
      <div className="debug-info">
        <p>
          Current Query: <code>?search={debouncedSearch}&sort={sort}</code>
        </p>
      </div>
    </div>
  );
};

export default ThreadList;
