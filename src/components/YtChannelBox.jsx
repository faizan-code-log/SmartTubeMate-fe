import React, {useState, useEffect, forwardRef, useImperativeHandle} from "react";
import { useDispatch, useSelector } from "react-redux";
import { chatsbeforeLoad, chatsLoadFailed, chatsLoadSuccess, ObjbeforeLoad, ObjLoadFailed, ObjLoadSuccess } 
from "../reducer/channelLoadStatusSlice";
import { setCurrentChannelChats } from "../reducer/currentChannelChatsSlice";
import ApiManager from "../ApiManager/ApiManager";
import './css/YtChannelBox.css';
import { RefreshCw } from 'lucide-react'; 
import { cn } from "@/lib/utils"; 
import { setSelectedChannel } from "../reducer/selectedChannelSlice";


const YtChannelBox = forwardRef(({imgSrc, channelId, chnlName}, ref) => {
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
        dispatch(setSelectedChannel(channelId));
        await loadChannelChats();
        await loadChannelObjInBot();
    }

    // Expose loadChannelData to the parent component
    useImperativeHandle(ref, () => ({
        loadChannelData, loadChannelChats
    }));
    
    return (
        <div className={cn(
                "relative yt-channel-box group", 
                channelUpdating && "channel-loading",
                selectedChannel === channelId && "highlight")}
            onClick={loadChannelData}
        >
            <Icon isloading={channelUpdating} setIsloading={setChannelUpdating} imgSrc={imgSrc} />
            <div className="channel-name">{chnlName}</div>
            <button
                onClick={updateChannelData}
                className="absolute top-1 right-1 rounded-full shadow hover:scale-150 hover:text-black transition-colors rounded-md hidden group-hover:block"
                aria-label="Reload Channel"
            >
                <RefreshCw size={16} className="text-gray-600" />
            </button>
        </div>
    );
});


/////////////////////////////////////

const Icon = ({isloading, imgSrc}) => {

    const [localLoad, setlocalLoad] = useState(isloading)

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

    return (
        <div className={`icon ${localLoad ? 'expanded' : 'shrunk'}`}>
            <img 
                src={imgSrc}
                alt="yt channel icon"
                className="yt-icon-pic"
            />
        </div>
    );
};

export default YtChannelBox;