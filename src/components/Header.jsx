import React, { useState, useRef, useEffect } from 'react';
import AccountPicBox from './AccountPicBox';
import { Settings, HelpCircle, Bell, Search, X, Sparkles, Moon, Sun, Menu } from 'lucide-react';
import { useSelector } from 'react-redux';
import './css/Header.css';

const Header = ({ isNightMode, onToggleTheme }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchResults, setSearchResults] = useState({ channels: [], chats: [] });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRef = useRef(null);
  
  const channels = useSelector((state) => state.channelData.channels);
  const currentChannelChats = useSelector((state) => state.currentChannelChats.chats);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    if (!value.trim()) {
      setSearchResults({ channels: [], chats: [] });
      return;
    }

    // Search channels
    const matchingChannels = channels.filter(channel =>
      channel.channel_name.toLowerCase().includes(value.toLowerCase())
    );

    // Search chats
    const matchingChats = currentChannelChats.filter(chat =>
      chat.previewText && chat.previewText.toLowerCase().includes(value.toLowerCase())
    );

    setSearchResults({
      channels: matchingChannels.slice(0, 5), // Limit to 5 results
      chats: matchingChats.slice(0, 5)
    });
  };

  const clearSearch = () => {
    setSearchTerm('');
    setSearchResults({ channels: [], chats: [] });
  };

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <div className="header-logo">
            <div className="simple-logo">
              <div className="logo-design">
                {/* Video Play Button */}
                <div className="logo-play-button">
                  <div className="logo-play-icon"></div>
                </div>
                {/* AI Sparkles */}
                <Sparkles size={10} className="logo-ai-sparkle sparkle-1" />
                <Sparkles size={8} className="logo-ai-sparkle sparkle-2" />
                <Sparkles size={7} className="logo-ai-sparkle sparkle-3" />
              </div>
            </div>
          </div>
          <div className="header-tagline">
            <h1 className="app-title">SmartTubeMate</h1>
            <p className="app-subtitle">AI-Powered YouTube Content Assistant</p>
          </div>
        </div>

        <div className="header-right">
          {/* Global Search Bar */}
          <div className="header-search-container">
            <div className={`header-search-wrapper ${isSearchFocused ? 'focused' : ''}`}>
              <Search size={18} className="header-search-icon" />
              <input
                type="text"
                placeholder="Search channels and chats..."
                value={searchTerm}
                onChange={handleSearchChange}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                className="header-search-input"
              />
              {searchTerm && (
                <button className="header-search-clear" onClick={clearSearch}>
                  <X size={16} />
                </button>
              )}
            </div>
            
            {/* Search Results Dropdown */}
            {isSearchFocused && searchTerm && (searchResults.channels.length > 0 || searchResults.chats.length > 0) && (
              <div className="header-search-results">
                {searchResults.channels.length > 0 && (
                  <div className="search-results-section">
                    <div className="search-results-title">Channels</div>
                    {searchResults.channels.map(channel => (
                      <div key={channel.id} className="search-result-item">
                        <img src={channel.img} alt={channel.channel_name} className="search-result-image" />
                        <span>{channel.channel_name}</span>
                      </div>
                    ))}
                  </div>
                )}
                {searchResults.chats.length > 0 && (
                  <div className="search-results-section">
                    <div className="search-results-title">Chats</div>
                    {searchResults.chats.map(chat => (
                      <div key={chat.id} className="search-result-item">
                        <span>{chat.previewText}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Desktop Actions */}
          <div className="header-actions desktop-actions">
            <button 
              className="header-action-button theme-toggle-button"
              title={isNightMode ? "Switch to Day Mode" : "Switch to Night Mode"}
              onClick={onToggleTheme}
            >
              {isNightMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              className="header-action-button"
              title="Notifications"
              onClick={() => {
                // TODO: Implement notifications
                console.log('Notifications clicked');
              }}
            >
              <Bell size={20} />
            </button>
            <button 
              className="header-action-button"
              title="Help"
              onClick={() => {
                // TODO: Implement help
                console.log('Help clicked');
              }}
            >
              <HelpCircle size={20} />
            </button>
            <button 
              className="header-action-button"
              title="Settings"
              onClick={() => {
                // TODO: Implement settings
                console.log('Settings clicked');
              }}
            >
              <Settings size={20} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="mobile-menu-container" ref={menuRef}>
            <button 
              className="mobile-menu-button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
            >
              <Menu size={24} />
            </button>

            {/* Mobile Dropdown Menu */}
            {isMobileMenuOpen && (
              <div className="mobile-menu-dropdown">
                <button 
                  className="mobile-menu-item"
                  onClick={() => {
                    onToggleTheme();
                    setIsMobileMenuOpen(false);
                  }}
                >
                  {isNightMode ? <Sun size={20} /> : <Moon size={20} />}
                  <span>{isNightMode ? "Day Mode" : "Night Mode"}</span>
                </button>
                <button 
                  className="mobile-menu-item"
                  onClick={() => {
                    // TODO: Implement notifications
                    console.log('Notifications clicked');
                    setIsMobileMenuOpen(false);
                  }}
                >
                  <Bell size={20} />
                  <span>Notifications</span>
                </button>
                <button 
                  className="mobile-menu-item"
                  onClick={() => {
                    // TODO: Implement help
                    console.log('Help clicked');
                    setIsMobileMenuOpen(false);
                  }}
                >
                  <HelpCircle size={20} />
                  <span>Help</span>
                </button>
                <button 
                  className="mobile-menu-item"
                  onClick={() => {
                    // TODO: Implement settings
                    console.log('Settings clicked');
                    setIsMobileMenuOpen(false);
                  }}
                >
                  <Settings size={20} />
                  <span>Settings</span>
                </button>
                <div className="mobile-menu-item account-item">
                  <AccountPicBox />
                  <span>Profile</span>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Profile */}
          <div className="desktop-profile">
            <AccountPicBox />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;