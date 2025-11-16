import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import './css/ChannelSidebar.css';
import YtChannelBox from "./YtChannelBox";
import AddButtonForm from "./AddButtonForm";
import ApiManager from "../ApiManager/ApiManager";
import CircularLoader from "./loader";
import { setSelectedChannel } from "../reducer/selectedChannelSlice";
import { setLoadedChannelsData } from "../reducer/channelsDataSlice";
import { Search } from 'lucide-react';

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

const ChannelSidebar = () => {
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const firstChannelRef = useRef(null); 
    const channels = useSelector((state) => state.channelData.channels);
    
    // Fixed maximum channels to display
    const maxDisplayChannels = 8;
    const [channelOrder, setChannelOrder] = useState([]);
    
    // Initialize channel order when channels are loaded
    useEffect(() => {
        if (channels.length > 0 && channelOrder.length === 0) {
            // Initial order: latest added first (reversed)
            const initialOrder = channels.slice().reverse().map(ch => ch.id);
            setChannelOrder(initialOrder);
        }
    }, [channels, channelOrder.length]);
    
    // Reorder channels based on channelOrder state
    const getOrderedChannels = () => {
        if (channelOrder.length === 0) return [];
        
        // Map channel IDs to actual channel objects
        const orderedChannels = channelOrder
            .map(id => channels.find(ch => ch.id === id))
            .filter(ch => ch !== undefined); // Filter out any undefined channels
        
        return orderedChannels;
    };
    
    // Get display channels (limited to max displayable)
    const displayChannels = getOrderedChannels().slice(0, maxDisplayChannels);
    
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

    useEffect(() => {
        console.log("In useEffect");
        setLoading(true);
        fetchChannels(dispatch).finally(() => setLoading(false));
    }, [dispatch]);

    // to update selected Channel as first on change of channels
    useEffect(() => {
        if (displayChannels.length > 0) {
            console.log("First channel in list Id: " + displayChannels[0].id);
            dispatch(setSelectedChannel(displayChannels[0].id));
            // Load latest chat for the first channel
            if (firstChannelRef.current) {
                firstChannelRef.current.loadChannelData(); 
            }
        }
    }, [displayChannels, dispatch]);

    return (
        <div className='channel-sidebar'>
            {/* Control Buttons Section */}
            <section className="control-buttons-section">
                {/* Search Channel Button */}
                <button 
                    className="control-btn search-btn"
                    onClick={() => {
                        // TODO: Implement search functionality
                        console.log('Search channels - Feature coming soon!');
                    }}
                    title="Search Channels (Coming Soon)"
                >
                    <Search size={18} />
                </button>
                
                {/* Add Channel Button - using existing AddButtonForm but styled as simple button */}
                <div className="add-button-wrapper">
                    <AddButtonForm />
                </div>
            </section>
            
            {/* Fixed channels container (no scroll) */}
            <div className="channels-container-fixed">
                {loading ? (
                    <CircularLoader />
                ) : (
                    displayChannels.map((channel, index) => {
                        const isLastChannel = index === displayChannels.length - 1;
                        const hasMoreChannels = channels.length > maxDisplayChannels;
                        const moreCount = channels.length - maxDisplayChannels;
                        
                        return (
                            <div key={channel.id} className="channel-wrapper">
                                <YtChannelBox
                                    ref={index === 0 ? firstChannelRef : null}
                                    channelId={channel.id}
                                    imgSrc={channel.img} 
                                    chnlName={channel.channel_name}
                                    onChannelSelect={moveChannelToTop}
                                />
                                {isLastChannel && hasMoreChannels && (
                                    <div className="more-badge" title={`${moreCount} more channels available. Click channel to see.`}>
                                        +{moreCount}
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default ChannelSidebar;
