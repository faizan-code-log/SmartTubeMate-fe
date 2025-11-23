import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useSelector } from 'react-redux';
import { X, Search } from 'lucide-react';
import './css/ChannelSearchPopup.css';

const ChannelSearchPopup = ({ isOpen, onClose, onChannelSelect, channels, buttonRef }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredChannels, setFilteredChannels] = useState([]);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const [isMobile, setIsMobile] = useState(false);
    const inputRef = useRef(null);
    const popupRef = useRef(null);

    // Check if mobile on mount and resize
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 767);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    // Position popup relative to channel sidebar right edge on desktop
    useEffect(() => {
        if (isOpen && buttonRef?.current && !isMobile) {
            const headerHeight = 60; // Header height in pixels
            const channelSidebarWidth = 90; // Channel sidebar width in pixels
            const spacing = 8; // Small gap from sidebar edge
            
            // Position left edge of popup at the right edge of channel sidebar
            const leftPosition = channelSidebarWidth + spacing;
            
            // Position below header (header height + small gap)
            const topPosition = headerHeight + spacing;
            
            setPosition({
                top: topPosition, // Below header
                left: leftPosition // Starting from channel sidebar right edge
            });
        }
    }, [isOpen, buttonRef, isMobile]);

    useEffect(() => {
        if (!searchTerm.trim()) {
            setFilteredChannels([]);
            return;
        }

        const filtered = channels.filter(channel =>
            channel.channel_name.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredChannels(filtered);
    }, [searchTerm, channels]);

    const handleChannelClick = (channel) => {
        if (onChannelSelect) {
            onChannelSelect(channel.id);
        }
        setSearchTerm('');
        onClose();
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
            onClose();
        }
    };

    if (!isOpen) return null;

    const popupContent = (
        <>
            {/* Invisible overlay to close on outside click */}
            <div className="channel-search-overlay" onClick={onClose} />
            
            {/* Tooltip-style popup positioned next to search button (desktop) or centered (mobile) */}
            <div 
                ref={popupRef}
                className="channel-search-popup" 
                style={{
                    position: 'fixed',
                    ...(isMobile ? {} : {
                        top: `${position.top}px`,
                        left: `${position.left}px`
                    })
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="channel-search-header">
                    <h3>Search Channels</h3>
                    <button className="close-button" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>
                
                <div className="channel-search-input-wrapper">
                    <Search size={18} className="search-icon" />
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Type channel name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="channel-search-input"
                    />
                    {searchTerm && (
                        <button 
                            className="clear-search-button"
                            onClick={() => setSearchTerm('')}
                        >
                            <X size={16} />
                        </button>
                    )}
                </div>

                {searchTerm && (
                    <div className="channel-search-results">
                        {filteredChannels.length > 0 ? (
                            filteredChannels.map((channel) => (
                                <div
                                    key={channel.id}
                                    className="channel-search-result-item"
                                    onClick={() => handleChannelClick(channel)}
                                >
                                    <img 
                                        src={channel.img} 
                                        alt={channel.channel_name}
                                        className="channel-result-image"
                                    />
                                    <span className="channel-result-name">{channel.channel_name}</span>
                                </div>
                            ))
                        ) : (
                            <div className="no-results-message">
                                No channels found matching "{searchTerm}"
                            </div>
                        )}
                    </div>
                )}
            </div>
        </>
    );

    // Render using portal to ensure it's at document body level and above all elements
    return createPortal(popupContent, document.body);
};

export default ChannelSearchPopup;

