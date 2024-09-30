import React, { useState } from 'react';
import './css/HistoryChatSearchBar.css';

const HistoryChatSearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      console.log("Search Term: ", searchTerm); // This is where you trigger the search functionality
    }
  };

  return (
    <div className="search-bar-container">
        <input
          type="text"
          placeholder="Search..."
          className="search-input"
          value={searchTerm}
          onChange={handleSearchChange}
          onKeyDown={handleKeyDown}
        />
    </div>
  );
};

export default HistoryChatSearchBar;
