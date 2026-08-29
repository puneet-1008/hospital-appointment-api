import React from "react";
import "./SearchBar.css";

/**
 * SearchBar component for filtering threads by search term
 * @param {string} value - Current search value
 * @param {Function} onChange - Callback when search value changes
 * @returns {JSX.Element}
 */
const SearchBar = ({ value, onChange }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search threads..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="search-input"
        aria-label="Search threads"
      />
    </div>
  );
};

export default SearchBar;
