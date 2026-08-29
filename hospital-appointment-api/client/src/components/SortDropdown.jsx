import React from "react";
import "./SortDropdown.css";

/**
 * SortDropdown component for sorting threads
 * @param {string} value - Current sort value
 * @param {Function} onChange - Callback when sort value changes
 * @returns {JSX.Element}
 */
const SortDropdown = ({ value, onChange }) => {
  return (
    <div className="sort-dropdown">
      <label htmlFor="sort-select">Sort by:</label>
      <select
        id="sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="sort-select"
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="popular">Most Popular</option>
        <option value="leastPopular">Least Popular</option>
      </select>
    </div>
  );
};

export default SortDropdown;
