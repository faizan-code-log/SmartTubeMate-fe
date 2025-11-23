import React, { useState, useEffect, useRef, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import './css/ChannelSidebar.css';
import YtChannelBox from "./YtChannelBox";
import AddButtonForm from "./AddButtonForm";
import ApiManager from "../ApiManager/ApiManager";
import CircularLoader from "./Loader";
import { setLoadedChannelsData } from "../reducer/channelsDataSlice";
import { Search } from 'lucide-react';
import ChannelSearchPopup from "./ChannelSearchPopup";

// const CNN_IMG = "https://upload.wikimedia.org/wikipedia/commons/6/66/CNN_International_logo.svg";
// const BBC_IMG = "https://upload.wikimedia.org/wikipedia/commons/4/41/BBC_Logo_2021.svg";
// const IMG = "https://yt3.googleusercontent.com/y_esGAQOhX4rTpWvrALErAJlFbm_2TIVrvcVfcZny7TuA8dJZgOQcC6KRfd_J5hljFe-foYXj9U=s160-c-k-c0x00ffffff-no-rj";

export const fetchChannels = async (dispatch) => {
    try {
        const response = await ApiManager.getChannels();
        if (response) {
            dispatch(setLoadedChannelsData(response));
        }
        console.log("Channels");
        console.log(response);
    } catch (error) {
        console.error('Error fetching channels:', error);
    }
};

const ChannelSidebar = ({ isChatSidebarOpen, onToggleChatSidebar }) => {
    const [loading, setLoading] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const dispatch = useDispatch();
    const firstChannelRef = useRef(null);
    const searchButtonRef = useRef(null);
    const channels = useSelector((state) => state.channelData.channels);
    const channelRefs = useRef({});
    const containerRef = useRef(null);
    
    // Dynamic maximum channels to display based on screen size
    const [maxDisplayChannels, setMaxDisplayChannels] = useState(8);
    const [channelOrder, setChannelOrder] = useState([]);
    
    // Calculate how many channels can fit based on available space
    useEffect(() => {
        const calculateMaxChannels = () => {
            const isMobile = window.innerWidth <= 767;
            
            if (isMobile) {
                // On mobile, channels scroll horizontally, so show all
                setMaxDisplayChannels(channels.length);
                return;
            }
            
            // Desktop: Calculate based on available vertical space
            const headerHeight = 60; // Header height
            const channelBoxHeight = 45; // Each channel box height (from YtChannelBox.css)
            const channelGap = 5; // Gap between channels (from CSS: gap: 5px in channels-container-fixed)
            const controlButtonHeight = 45; // Each control button height
            const controlButtonsGap = 8; // Gap between control buttons (var(--space-sm) = 0.5rem = 8px)
            const controlButtonsPadding = 8; // Padding around control buttons (var(--space-sm) = 0.5rem = 8px)
            const containerPaddingTop = 6; // Top padding (from CSS: padding: 6px 0 15px 0)
            const containerPaddingBottom = 15; // Bottom padding
            
            // Count control buttons
            // Always visible: search button + add button = 2 buttons
            // Conditionally visible: chat sidebar toggle (when chat sidebar is closed)
            const numControlButtons = isChatSidebarOpen ? 2 : 3;
            const controlButtonsTotalHeight = (numControlButtons * controlButtonHeight) + 
                                             ((numControlButtons - 1) * controlButtonsGap) + 
                                             (controlButtonsPadding * 2);
            
            // Calculate available height
            const viewportHeight = window.innerHeight;
            const availableHeight = viewportHeight - headerHeight - containerPaddingTop - containerPaddingBottom - controlButtonsTotalHeight;
            
            // Calculate how many channels can fit
            // Formula: (availableHeight + gap) / (channelHeight + gap)
            // Add gap to availableHeight to account for the last channel not needing a gap after it
            const channelsThatFit = Math.floor((availableHeight + channelGap) / (channelBoxHeight + channelGap));
            
            // Ensure at least 1 channel is shown, and don't exceed total channels
            // Also ensure we show at least 3 channels for better UX
            const minChannels = Math.min(3, channels.length);
            const maxChannels = Math.max(minChannels, Math.min(channelsThatFit, channels.length));
            
            setMaxDisplayChannels(maxChannels);
        };
        
        // Calculate immediately
        calculateMaxChannels();
        
        // Recalculate on window resize and when chat sidebar state changes
        window.addEventListener('resize', calculateMaxChannels);
        return () => window.removeEventListener('resize', calculateMaxChannels);
    }, [channels.length, isChatSidebarOpen]);
    
    // Initialize channel order when channels are loaded
    useEffect(() => {
        if (channels.length > 0 && channelOrder.length === 0) {
            // Initial order: latest added first (reversed)
            const initialOrder = channels.slice().reverse().map(ch => ch.id);
            setChannelOrder(initialOrder);
        }
    }, [channels, channelOrder.length]);
    
    // Reorder channels based on channelOrder state
    const orderedChannels = useMemo(() => {
        if (channelOrder.length === 0) return [];

        return channelOrder
            .map(id => channels.find(ch => ch.id === id))
            .filter(Boolean);
    }, [channelOrder, channels]);
    
    // Get display channels (limited to dynamically calculated max displayable)
    const displayChannels = useMemo(
        () => orderedChannels.slice(0, maxDisplayChannels),
        [orderedChannels, maxDisplayChannels]
    );
    
    // Calculate remaining channels count
    const remainingChannelsCount = orderedChannels.length - maxDisplayChannels;
    
    // Function to move selected channel to top
    const moveChannelToTop = (channelId) => {
        setChannelOrder(prevOrder => {
            // If already at top, no need to reorder
            if (prevOrder[0] === channelId) return prevOrder;
            
            // Remove the selected channel from current position
            const filteredOrder = prevOrder.filter(id => id !== channelId);
            
            // Add it to the beginning
            return [channelId, ...filteredOrder];
        });
    };

    // Handle channel selection from search popup
    const handleChannelSelectFromSearch = (channelId) => {
        moveChannelToTop(channelId);
        // Find and trigger the channel's loadChannelData
        const channelRef = channelRefs.current[channelId];
        if (channelRef && channelRef.loadChannelData) {
            // On mobile, open chat sidebar when selecting from search
            const isMobile = window.innerWidth <= 767;
            if (isMobile && !isChatSidebarOpen) {
                onToggleChatSidebar();
            }
            channelRef.loadChannelData();
        }
    };

    const initialFetchRef = useRef(false);
    useEffect(() => {
        if (initialFetchRef.current) {
            return;
        }
        initialFetchRef.current = true;
        setLoading(true);
        fetchChannels(dispatch).finally(() => setLoading(false));
    }, [dispatch]);

    // Automatically load the first channel once after channels are fetched
    const hasAutoLoadedRef = useRef(false);
    useEffect(() => {
        if (
            hasAutoLoadedRef.current ||
            displayChannels.length === 0 ||
            !firstChannelRef.current
        ) {
            return;
        }

        hasAutoLoadedRef.current = true;
        firstChannelRef.current.loadChannelData();
    }, [displayChannels.length]);

    return (
        <div className='channel-sidebar'>
            {/* Control Buttons Section - Desktop only */}
            <section className="control-buttons-section">
                {/* Chat Sidebar Toggle Button - shown when chat sidebar is closed */}
                {!isChatSidebarOpen && (
                    <button 
                        className="control-btn chat-sidebar-toggle-channel"
                        onClick={onToggleChatSidebar}
                        title="Show chat sidebar"
                    >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.83496 3.99992C6.38353 4.00411 6.01421 4.0122 5.69824 4.03801C5.31232 4.06954 5.03904 4.12266 4.82227 4.20012L4.62207 4.28606C4.18264 4.50996 3.81498 4.85035 3.55859 5.26848L3.45605 5.45207C3.33013 5.69922 3.25006 6.01354 3.20801 6.52824C3.16533 7.05065 3.16504 7.71885 3.16504 8.66301V11.3271C3.16504 12.2712 3.16533 12.9394 3.20801 13.4618C3.25006 13.9766 3.33013 14.2909 3.45605 14.538L3.55859 14.7216C3.81498 15.1397 4.18266 15.4801 4.62207 15.704L4.82227 15.79C5.03904 15.8674 5.31234 15.9205 5.69824 15.9521C6.01398 15.9779 6.383 15.986 6.83398 15.9902L6.83496 3.99992ZM18.165 11.3271C18.165 12.2493 18.1653 12.9811 18.1172 13.5702C18.0745 14.0924 17.9916 14.5472 17.8125 14.9648L17.7295 15.1415C17.394 15.8 16.8834 16.3511 16.2568 16.7353L15.9814 16.8896C15.5157 17.1268 15.0069 17.2285 14.4102 17.2773C13.821 17.3254 13.0893 17.3251 12.167 17.3251H7.83301C6.91071 17.3251 6.17898 17.3254 5.58984 17.2773C5.06757 17.2346 4.61294 17.1508 4.19531 16.9716L4.01855 16.8896C3.36014 16.5541 2.80898 16.0434 2.4248 15.4169L2.27051 15.1415C2.03328 14.6758 1.93158 14.167 1.88281 13.5702C1.83468 12.9811 1.83496 12.2493 1.83496 11.3271V8.66301C1.83496 7.74072 1.83468 7.00898 1.88281 6.41985C1.93157 5.82309 2.03329 5.31432 2.27051 4.84856L2.4248 4.57317C2.80898 3.94666 3.36012 3.436 4.01855 3.10051L4.19531 3.0175C4.61285 2.83843 5.06771 2.75548 5.58984 2.71281C6.17898 2.66468 6.91071 2.66496 7.83301 2.66496H12.167C13.0893 2.66496 13.821 2.66468 14.4102 2.71281C15.0069 2.76157 15.5157 2.86329 15.9814 3.10051L16.2568 3.25481C16.8833 3.63898 17.394 4.19012 17.7295 4.84856L17.8125 5.02531C17.9916 5.44285 18.0745 5.89771 18.1172 6.41985C18.1653 7.00898 18.165 7.74072 18.165 8.66301V11.3271ZM8.16406 15.995H12.167C13.1112 15.995 13.7794 15.9947 14.3018 15.9521C14.8164 15.91 15.1308 15.8299 15.3779 15.704L15.5615 15.6015C15.9797 15.3451 16.32 14.9774 16.5439 14.538L16.6299 14.3378C16.7074 14.121 16.7605 13.8478 16.792 13.4618C16.8347 12.9394 16.835 12.2712 16.835 11.3271V8.66301C16.835 7.71885 16.8347 7.05065 16.792 6.52824C16.7605 6.14232 16.7073 5.86904 16.6299 5.65227L16.5439 5.45207C16.32 5.01264 15.9796 4.64498 15.5615 4.3886L15.3779 4.28606C15.1308 4.16013 14.8165 4.08006 14.3018 4.03801C13.7794 3.99533 13.1112 3.99504 12.167 3.99504H8.16406C8.16407 3.99667 8.16504 3.99829 8.16504 3.99992L8.16406 15.995Z"></path>
                        </svg>
                    </button>
                )}
                {/* Search Channel Button - Desktop only */}
                <button 
                    ref={searchButtonRef}
                    className="control-btn search-btn desktop-only"
                    onClick={() => setIsSearchOpen(true)}
                    title="Search Channels"
                >
                    <Search size={18} />
                </button>
                
                {/* Add Channel Button - Desktop only */}
                <div className="add-button-wrapper desktop-only">
                    <AddButtonForm />
                </div>
            </section>
            
            {/* Fixed channels container (no scroll) - includes mobile buttons */}
            <div className="channels-container-fixed">
                {/* Mobile: Search and Add buttons at the start */}
                <div className="mobile-control-buttons">
                    {/* Chat Sidebar Toggle Button - Mobile only, shown when chat sidebar is closed */}
                    {!isChatSidebarOpen && (
                        <button 
                            className="mobile-control-btn chat-sidebar-toggle-channel"
                            onClick={onToggleChatSidebar}
                            title="Show chat sidebar"
                        >
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6.83496 3.99992C6.38353 4.00411 6.01421 4.0122 5.69824 4.03801C5.31232 4.06954 5.03904 4.12266 4.82227 4.20012L4.62207 4.28606C4.18264 4.50996 3.81498 4.85035 3.55859 5.26848L3.45605 5.45207C3.33013 5.69922 3.25006 6.01354 3.20801 6.52824C3.16533 7.05065 3.16504 7.71885 3.16504 8.66301V11.3271C3.16504 12.2712 3.16533 12.9394 3.20801 13.4618C3.25006 13.9766 3.33013 14.2909 3.45605 14.538L3.55859 14.7216C3.81498 15.1397 4.18266 15.4801 4.62207 15.704L4.82227 15.79C5.03904 15.8674 5.31234 15.9205 5.69824 15.9521C6.01398 15.9779 6.383 15.986 6.83398 15.9902L6.83496 3.99992ZM18.165 11.3271C18.165 12.2493 18.1653 12.9811 18.1172 13.5702C18.0745 14.0924 17.9916 14.5472 17.8125 14.9648L17.7295 15.1415C17.394 15.8 16.8834 16.3511 16.2568 16.7353L15.9814 16.8896C15.5157 17.1268 15.0069 17.2285 14.4102 17.2773C13.821 17.3254 13.0893 17.3251 12.167 17.3251H7.83301C6.91071 17.3251 6.17898 17.3254 5.58984 17.2773C5.06757 17.2346 4.61294 17.1508 4.19531 16.9716L4.01855 16.8896C3.36014 16.5541 2.80898 16.0434 2.4248 15.4169L2.27051 15.1415C2.03328 14.6758 1.93158 14.167 1.88281 13.5702C1.83468 12.9811 1.83496 12.2493 1.83496 11.3271V8.66301C1.83496 7.74072 1.83468 7.00898 1.88281 6.41985C1.93157 5.82309 2.03329 5.31432 2.27051 4.84856L2.4248 4.57317C2.80898 3.94666 3.36012 3.436 4.01855 3.10051L4.19531 3.0175C4.61285 2.83843 5.06771 2.75548 5.58984 2.71281C6.17898 2.66468 6.91071 2.66496 7.83301 2.66496H12.167C13.0893 2.66496 13.821 2.66468 14.4102 2.71281C15.0069 2.76157 15.5157 2.86329 15.9814 3.10051L16.2568 3.25481C16.8833 3.63898 17.394 4.19012 17.7295 4.84856L17.8125 5.02531C17.9916 5.44285 18.0745 5.89771 18.1172 6.41985C18.1653 7.00898 18.165 7.74072 18.165 8.66301V11.3271ZM8.16406 15.995H12.167C13.1112 15.995 13.7794 15.9947 14.3018 15.9521C14.8164 15.91 15.1308 15.8299 15.3779 15.704L15.5615 15.6015C15.9797 15.3451 16.32 14.9774 16.5439 14.538L16.6299 14.3378C16.7074 14.121 16.7605 13.8478 16.792 13.4618C16.8347 12.9394 16.835 12.2712 16.835 11.3271V8.66301C16.835 7.71885 16.8347 7.05065 16.792 6.52824C16.7605 6.14232 16.7073 5.86904 16.6299 5.65227L16.5439 5.45207C16.32 5.01264 15.9796 4.64498 15.5615 4.3886L15.3779 4.28606C15.1308 4.16013 14.8165 4.08006 14.3018 4.03801C13.7794 3.99533 13.1112 3.99504 12.167 3.99504H8.16406C8.16407 3.99667 8.16504 3.99829 8.16504 3.99992L8.16406 15.995Z"></path>
                            </svg>
                        </button>
                    )}
                    {/* Search Channel Button - Mobile */}
                    <button 
                        ref={searchButtonRef}
                        className="mobile-control-btn search-btn"
                        onClick={() => setIsSearchOpen(true)}
                        title="Search Channels"
                    >
                        <Search size={18} />
                    </button>
                    
                    {/* Add Channel Button - Mobile */}
                    <div className="mobile-add-button-wrapper">
                        <AddButtonForm />
                    </div>
                </div>
                
                {loading ? (
                    <CircularLoader />
                ) : (
                    displayChannels.map((channel, index) => {
                        const isLastChannel = index === displayChannels.length - 1;
                        const hasMoreChannels = remainingChannelsCount > 0;
                        
                        const channelRef = index === 0 ? firstChannelRef : React.createRef();
                        
                        return (
                            <div key={channel.id} className="channel-wrapper">
                                <YtChannelBox
                                    ref={(ref) => {
                                        if (index === 0) {
                                            firstChannelRef.current = ref;
                                        }
                                        // Store ref for search functionality
                                        if (ref) {
                                            channelRefs.current[channel.id] = ref;
                                        }
                                    }}
                                    channelId={channel.id}
                                    imgSrc={channel.img} 
                                    chnlName={channel.channel_name}
                                    onChannelSelect={moveChannelToTop}
                                    onMobileChannelSelect={!isChatSidebarOpen ? onToggleChatSidebar : undefined}
                                />
                                {isLastChannel && hasMoreChannels && (
                                    <div className="more-badge" title={`${remainingChannelsCount} more channel${remainingChannelsCount !== 1 ? 's' : ''} available. Scroll or resize to see more.`}>
                                        +{remainingChannelsCount}
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
            
            {/* Channel Search Popup */}
            <ChannelSearchPopup
                isOpen={isSearchOpen}
                onClose={() => setIsSearchOpen(false)}
                onChannelSelect={handleChannelSelectFromSearch}
                channels={channels}
                buttonRef={searchButtonRef}
            />
        </div>
    );
};

export default ChannelSidebar;
