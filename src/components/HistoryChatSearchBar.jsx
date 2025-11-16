import React, { useState, useRef, useEffect } from 'react';
import './css/HistoryChatSearchBar.css';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentChannelChats } from '../reducer/currentChannelChatsSlice';
import { Search, X, Filter } from 'lucide-react';

const HistoryChatSearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [searchResults, setSearchResults] = useState(0);
  const allChats = useSelector((state) => state.currentChannelChats.chats);
  const dispatch = useDispatch();
  const inputRef = useRef(null);

  // Store original chats for reset functionality
  const [originalChats, setOriginalChats] = useState([]);

  useEffect(() => {
    if (allChats.length > 0 && originalChats.length === 0) {
      setOriginalChats(allChats);
    }
  }, [allChats, originalChats.length]);

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setSearchTerm(value);
    
    if (!value) {
      // Reset to all chats if search is cleared
      dispatch(setCurrentChannelChats(originalChats));
      setSearchResults(0);
    } else {
      const filtered = originalChats.filter(chat =>
        chat.previewText && chat.previewText.toLowerCase().includes(value.toLowerCase())
      );
      dispatch(setCurrentChannelChats(filtered));
      setSearchResults(filtered.length);
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
    dispatch(setCurrentChannelChats(originalChats));
    setSearchResults(0);
    inputRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      clearSearch();
    }
  };

  return (
    <div className="search-bar-container">
      <div className={`search-input-wrapper ${isFocused ? 'focused' : ''}`}>
        <div className="search-icon">
          <Search size={18} />
        </div>
        
        <input
          ref={inputRef}
          type="text"
          placeholder="Search conversations..."
          className="search-input"
          value={searchTerm}
          onChange={handleSearchChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
        />
        
        {searchTerm && (
          <button 
            className="clear-button"
            onClick={clearSearch}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
        
        <button 
          className="filter-button"
          onClick={() => setShowFilters(!showFilters)}
          aria-label="Filter options"
        >
          <Filter size={16} />
        </button>
      </div>
      
      {searchTerm && (
        <div className="search-results-info">
          {searchResults > 0 ? (
            <span className="results-count">
              {searchResults} conversation{searchResults !== 1 ? 's' : ''} found
            </span>
          ) : (
            <span className="no-results">No conversations found</span>
          )}
        </div>
      )}
      
      {showFilters && (
        <div className="filter-dropdown">
          <div className="filter-option">
            <input type="checkbox" id="recent" />
            <label htmlFor="recent">Recent conversations</label>
          </div>
          <div className="filter-option">
            <input type="checkbox" id="favorites" />
            <label htmlFor="favorites">Favorites</label>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryChatSearchBar;
