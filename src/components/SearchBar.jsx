import React from 'react';
import { Search } from '@mui/icons-material';
import './SearchBar.css';
const SearchBar = ({ searchTerm, onSearchChange, onClearSearch }) => {
  return (
    <div className="search-box">
      <Search className="search-icon" />
      <input
        type="text"
        className="form-input search-input"
        placeholder="Search employees by name, email, position, or department..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      {searchTerm && (
        <button
          className="btn btn-sm btn-secondary"
          onClick={onClearSearch}
          style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)' }}
        >
          Clear
        </button>
      )}
    </div>
  );
};

export default SearchBar;