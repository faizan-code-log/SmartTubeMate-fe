import React, {useState, useEffect, forwardRef, useImperativeHandle, useRef} from "react";
import { useDispatch, useSelector } from "react-redux";
import { chatsbeforeLoad, chatsLoadFailed, chatsLoadSuccess, ObjbeforeLoad, ObjLoadFailed, ObjLoadSuccess } 
from "../reducer/channelLoadStatusSlice";
import { setCurrentChannelChats } from "../reducer/currentChannelChatsSlice";
import { clearConversation, setConversationLoading, setCurrentChatConversation } from "../reducer/currentChatConversationSlice";
import { setSelectedChat } from "../reducer/selectedChatSlice";
import ApiManager from "../ApiManager/ApiManager";
import './css/YtChannelBox.css';
import { RefreshCw } from 'lucide-react'; 
import { cn } from "@/lib/utils"; 
import { setSelectedChannel } from "../reducer/selectedChannelSlice";


// Dynamically determine API base URL based on current hostname
const getApiBaseUrl = () => {
    const hostname = window.location.hostname;
    const apiPort = import.meta.env?.VITE_API_PORT || '8000';
    return `http://${hostname}:${apiPort}`;
};

const API_BASE_URL = getApiBaseUrl();

const buildImageUrl = (src) => {
    if (!src) return null;

    // Already absolute (http, https, data URIs, protocol-relative URLs etc.)
    if (src.startsWith('http://') || 
        src.startsWith('https://') || 
        src.startsWith('//') || 
        src.startsWith('data:')) {
        return src;
    }

    // Ensure we don't end up with double slashes
    const sanitizedPath = src.replace(/^\/+/, '');
    return `${API_BASE_URL}/${sanitizedPath}`;
};

const YtChannelBox = forwardRef(({imgSrc, channelId, chnlName, onChannelSelect, onMobileChannelSelect}, ref) => {
    const dispatch = useDispatch();
    const [channelUpdating, setChannelUpdating] = useState(false);
    const selectedChannel = useSelector((state) => state.selectedChannel.channelId);
    const pollingTimeoutRef = useRef(null);

    const updateChannelData = async () => {
        setChannelUpdating(true);
        try {
            console.log(`Reloading data for channel ID: ${channelId}`);
            const result = await ApiManager.updateChannel(channelId);
            
            // Check if it's a background job (new API)
            if (result && result.jobId) {
                console.log(`Background job started: ${result.jobId}`);
                // Show initial notification that job started
                console.log(`Channel update job started. Job ID: ${result.jobId}`);
                // Start polling for job status (don't set updating to false - keep spinner running)
                pollJobStatus(result.jobId);
            } 
            // Legacy API - already handled in ApiManager with alert
            else if (result && result.success) {
                setChannelUpdating(false);
            } else {
                setChannelUpdating(false);
            }
        } catch (error) {
            console.error("Error reloading channel:", error);
            setChannelUpdating(false);
            alert('Failed to start channel update: ' + error.message);
        }
    };

    const pollJobStatus = async (jobId) => {
        const maxTime = 30 * 60 * 1000; // Maximum 30 minutes total
        const startTime = Date.now();
        let attempts = 0;
        
        // Exponential backoff: start at 5s, increase gradually up to 30s max
        const getPollInterval = (attempt) => {
            const baseInterval = 5000; // 5 seconds
            const maxInterval = 30000; // 30 seconds max
            // Exponential backoff: 5s, 7s, 10s, 15s, 20s, 25s, 30s, then stay at 30s
            const interval = Math.min(baseInterval * Math.pow(1.5, Math.min(attempt, 5)), maxInterval);
            return Math.round(interval);
        };

        const poll = async () => {
            try {
                attempts++;
                const elapsed = Date.now() - startTime;
                
                // Check if we've exceeded max time (30 minutes)
                if (elapsed >= maxTime) {
                    setChannelUpdating(false);
                    alert('Channel update is taking longer than expected. The job may still be running in the background.');
                    pollingTimeoutRef.current = null;
                    return;
                }
                
                const statusResponse = await ApiManager.getJobStatus(jobId);
                
                console.log(`Job ${jobId} status (attempt ${attempts}, ${Math.round(elapsed/1000)}s elapsed):`, statusResponse);
                
                // Check job status - adjust these based on your backend's actual response format
                const jobStatus = statusResponse.status || statusResponse.job_status;
                const isComplete = jobStatus === 'completed' || jobStatus === 'success' || jobStatus === 'done';
                const isFailed = jobStatus === 'failed' || jobStatus === 'error';
                
                if (isComplete) {
                    setChannelUpdating(false);
                    const message = statusResponse.message || 'Channel updated successfully!';
                    alert(message);
                    pollingTimeoutRef.current = null;
                    return; // Stop polling
                } else if (isFailed) {
                    setChannelUpdating(false);
                    const errorMsg = statusResponse.message || statusResponse.error || 'Channel update failed';
                    alert('Channel update failed: ' + errorMsg);
                    pollingTimeoutRef.current = null;
                    return; // Stop polling
                } else {
                    // Job still in progress (pending, running, etc.)
                    // Calculate next poll interval with exponential backoff
                    const nextInterval = getPollInterval(attempts);
                    console.log(`Job ${jobId} still in progress. Next poll in ${nextInterval/1000}s`);
                    pollingTimeoutRef.current = setTimeout(poll, nextInterval);
                }
            } catch (error) {
                console.error(`Error polling job status for ${jobId}:`, error);
                // On error, retry with exponential backoff but limit retries
                if (attempts < 20) {
                    const nextInterval = getPollInterval(attempts);
                    pollingTimeoutRef.current = setTimeout(poll, nextInterval);
                } else {
                    setChannelUpdating(false);
                    alert('Error checking update status after multiple attempts. The update may still be in progress.');
                    pollingTimeoutRef.current = null;
                }
            }
        };

        // Start polling after initial delay
        const initialInterval = getPollInterval(0);
        console.log(`Starting job status polling for ${jobId}. Initial interval: ${initialInterval/1000}s`);
        pollingTimeoutRef.current = setTimeout(poll, initialInterval);
    };

    const loadChannelObjInBot = async () => {
        dispatch(ObjbeforeLoad());
        // Load Channel in Chatbot memory
        console.log("Loading Channel in Chatbot memory");
        const status = await ApiManager.loadAChannel(channelId);
        if(status){
            dispatch(ObjLoadSuccess());
        }else{
            dispatch(ObjLoadFailed());
        }
    }

    const loadChannelChats = async () => {
        dispatch(chatsbeforeLoad());
        let chats = await ApiManager.getChannelChats(channelId);
        
        if (Array.isArray(chats)) {
            // If no chats exist, create a new chat automatically
            if (chats.length === 0) {
                console.log(`No chats found for channel ${channelId}. Creating a new chat...`);
                try {
                    const createResult = await ApiManager.addNewChat(channelId);
                    if (createResult) {
                        // Reload chats after creating
                        chats = await ApiManager.getChannelChats(channelId);
                        console.log(`New chat created. Reloaded chats:`, chats);
                    } else {
                        console.error("Failed to create new chat");
                        dispatch(chatsLoadFailed());
                        return null;
                    }
                } catch (error) {
                    console.error("Error creating new chat:", error);
                    dispatch(chatsLoadFailed());
                    return null;
                }
            }
            
            dispatch(setCurrentChannelChats(chats));
            dispatch(chatsLoadSuccess());
            return chats;
        } else {
            dispatch(chatsLoadFailed());
            return null;
        }
    }

    const loadChannelData = async () => {
        // Move this channel to top of the list
        if (onChannelSelect) {
            onChannelSelect(channelId);
        }
        
        // On mobile, open chat sidebar when channel is selected
        const isMobile = window.innerWidth <= 767;
        if (isMobile && onMobileChannelSelect) {
            onMobileChannelSelect();
        }
        
        // Clear previous conversation and reset chat selection
        dispatch(clearConversation());
        dispatch(setSelectedChat(null));
        dispatch(setConversationLoading(true));
        
        // Set new channel
        dispatch(setSelectedChannel(channelId));
        
        // Load channel chats and bot data
        const chats = await loadChannelChats();
        await loadChannelObjInBot();
        
        // Load the latest chat conversation if available
        await loadLatestChatConversation(chats);
    }

    const loadLatestChatConversation = async (cachedChats) => {
        try {
            if (!Array.isArray(cachedChats)) {
                return;
            }

            const chats = cachedChats;
            if (chats && chats.length > 0) {
                // Get the latest chat (assuming it's the first one or most recent)
                const latestChat = chats[0];
                dispatch(setSelectedChat(latestChat.id));
                
                // Load the conversation for the latest chat
                const conversation = await ApiManager.getConversation(channelId, latestChat.id);
                if (conversation) {
                    dispatch(setCurrentChatConversation(conversation));
                }
            }
        } catch (error) {
            console.error("Error loading latest chat conversation:", error);
        }
    }

    // Expose loadChannelData to the parent component
    useImperativeHandle(ref, () => ({
        loadChannelData, loadChannelChats
    }));
    
    // Cleanup tooltips and polling on unmount
    useEffect(() => {
        return () => {
            // Remove any lingering tooltips when component unmounts
            const tooltips = document.querySelectorAll('.channel-tooltip-dynamic');
            tooltips.forEach(tooltip => {
                if (document.body.contains(tooltip)) {
                    document.body.removeChild(tooltip);
                }
            });
            // Clear polling timeout if component unmounts
            if (pollingTimeoutRef.current) {
                clearTimeout(pollingTimeoutRef.current);
                pollingTimeoutRef.current = null;
            }
        };
    }, []);
    
    return (
        <div 
            className={cn(
                "relative yt-channel-box group", 
                channelUpdating && "channel-loading",
                selectedChannel === channelId && "highlight"
            )}
            onClick={loadChannelData}
            onMouseEnter={(e) => {
                const tooltip = document.createElement('div');
                tooltip.className = 'channel-tooltip-dynamic';
                tooltip.textContent = chnlName;
                
                const rect = e.currentTarget.getBoundingClientRect();
                tooltip.style.position = 'fixed';
                tooltip.style.left = (rect.right + 10) + 'px';
                tooltip.style.top = (rect.top + rect.height / 2) + 'px';
                tooltip.style.transform = 'translateY(-50%)';
                tooltip.style.background = 'rgba(0, 0, 0, 0.95)';
                tooltip.style.color = 'white';
                tooltip.style.padding = '8px 12px';
                tooltip.style.borderRadius = '8px';
                tooltip.style.fontSize = '12px';
                tooltip.style.fontWeight = '600';
                tooltip.style.whiteSpace = 'nowrap';
                tooltip.style.zIndex = '999999';
                tooltip.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.4)';
                tooltip.style.backdropFilter = 'blur(20px)';
                tooltip.style.border = '1px solid rgba(255, 255, 255, 0.1)';
                tooltip.style.pointerEvents = 'none';
                
                document.body.appendChild(tooltip);
                e.currentTarget._tooltip = tooltip;
            }}
            onMouseLeave={(e) => {
                if (e.currentTarget._tooltip) {
                    try {
                        if (document.body.contains(e.currentTarget._tooltip)) {
                            document.body.removeChild(e.currentTarget._tooltip);
                        }
                    } catch (error) {
                        console.error('Error removing tooltip:', error);
                    }
                    e.currentTarget._tooltip = null;
                }
            }}
        >
            <Icon isloading={channelUpdating} setIsloading={setChannelUpdating} imgSrc={imgSrc} />
            <div className="channel-name">{chnlName}</div>
            <button
                onClick={(e) => {
                    e.stopPropagation(); // Prevent triggering parent's onClick
                    updateChannelData();
                }}
                className="channel-sync-button"
                aria-label="Reload Channel"
            >
                <RefreshCw size={12} className="sync-icon" style={{animationDuration: channelUpdating ? '1s' : '0s'}} />
            </button>
        </div>
    );
});


/////////////////////////////////////

const Icon = ({isloading, imgSrc}) => {

    const [localLoad, setlocalLoad] = useState(isloading)
    const [imageError, setImageError] = useState(false)
    const resolvedSrc = React.useMemo(() => {
        const resolved = buildImageUrl(imgSrc);
        console.log('Image URL resolution:', { imgSrc, resolved });
        return resolved;
    }, [imgSrc])

    useEffect(() => {
        // Set an interval to toggle the state value every 1 second
        console.log("isLoading : " + isloading);
        if(isloading){
            const interval = setInterval(() => {
                console.log("local load: " + localLoad);
                setlocalLoad((localLoad) => !localLoad); // Toggle the value
            }, 1000);
    
            return () => clearInterval(interval); // Clean up the interval on component unmount
        }else{
            setlocalLoad(false); // to make sure to shrink at last
        }
    }, [localLoad, isloading]);

    const handleImageError = () => {
        setImageError(true);
    };

    useEffect(() => {
        // Reset error state when src changes
        if (resolvedSrc) {
            setImageError(false);
        } else {
            setImageError(true);
        }
    }, [resolvedSrc]);

    return (
        <div className={`icon ${localLoad ? 'expanded' : 'shrunk'}`}>
            {!imageError && resolvedSrc ? (
                <img 
                    src={resolvedSrc}
                    alt="channel icon"
                    className="yt-icon-pic"
                    onError={handleImageError}
                    onLoad={() => {
                        console.log('Image loaded successfully:', resolvedSrc);
                        setImageError(false);
                    }}
                />
            ) : (
                <div className="yt-icon-fallback">
                    <span>📺</span>
                </div>
            )}
        </div>
    );
};

export default YtChannelBox;