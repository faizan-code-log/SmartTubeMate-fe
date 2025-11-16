import React, {useState, useEffect, forwardRef, useImperativeHandle} from "react";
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


const API_BASE_URL = import.meta.env?.VITE_API_BASE_URL || 'http://localhost:8000';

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

const YtChannelBox = forwardRef(({imgSrc, channelId, chnlName, onChannelSelect}, ref) => {
    const dispatch = useDispatch();
    const [channelUpdating, setChannelUpdating] = useState(false);
    const selectedChannel = useSelector((state) => state.selectedChannel.channelId);

    const updateChannelData = async () => {
        setChannelUpdating(true);
        try {
            console.log(`Reloading data for channel ID: ${channelId}`);
            await ApiManager.updateChannel(channelId)
            // await new Promise(resolve => setTimeout(resolve, 9000));
            setChannelUpdating(false);
        } catch (error) {
            console.error("Error reloading channel:", error);
        } finally {
            setChannelUpdating(false);
        }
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
        const chats = await ApiManager.getChannelChats(channelId);
        if(chats){
            dispatch(setCurrentChannelChats(chats));
            dispatch(chatsLoadSuccess());
        }else{
            dispatch(chatsLoadFailed());
        }
    }

    const loadChannelData = async () => {
        // Move this channel to top of the list
        if (onChannelSelect) {
            onChannelSelect(channelId);
        }
        
        // Clear previous conversation and reset chat selection
        dispatch(clearConversation());
        dispatch(setSelectedChat(null));
        dispatch(setConversationLoading(true));
        
        // Set new channel
        dispatch(setSelectedChannel(channelId));
        
        // Load channel chats and bot data
        await loadChannelChats();
        await loadChannelObjInBot();
        
        // Load the latest chat conversation if available
        await loadLatestChatConversation();
    }

    const loadLatestChatConversation = async () => {
        try {
            const chats = await ApiManager.getChannelChats(channelId);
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
    
    // Cleanup tooltips on unmount
    useEffect(() => {
        return () => {
            // Remove any lingering tooltips when component unmounts
            const tooltips = document.querySelectorAll('.channel-tooltip-dynamic');
            tooltips.forEach(tooltip => {
                if (document.body.contains(tooltip)) {
                    document.body.removeChild(tooltip);
                }
            });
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
                onClick={updateChannelData}
                className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hidden group-hover:flex items-center justify-center w-6 h-6 border-2 border-white hover:from-blue-600 hover:to-purple-700 transform hover:scale-110"
                aria-label="Reload Channel"
            >
                <RefreshCw size={12} className="text-white animate-spin" style={{animationDuration: channelUpdating ? '1s' : '0s'}} />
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