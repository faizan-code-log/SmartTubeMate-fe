import React, {useState, useEffect, useRef} from "react";
import { useDispatch } from "react-redux";
import './css/ChannelSidebar.css';
import YtChannelBox from "./YtChannelBox";
import AccountPicBox from "./AccountPicBox";
import AddButtonForm from "./AddButtonForm";
import ApiManager from "../ApiManager/ApiManager";
import CircularLoader from "./loader";
import { setSelectedChannel } from "../reducer/selectedChannelSlice";
import { setLoadedChannelsData } from "../reducer/channelsDataSlice";

const CNN_IMG = "https://upload.wikimedia.org/wikipedia/commons/6/66/CNN_International_logo.svg"
const BBC_IMG = "https://upload.wikimedia.org/wikipedia/commons/4/41/BBC_Logo_2021.svg"

const ChannelSidebar = () => {
    const [channels, setChannels] = useState([]);
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const firstChannelRef = useRef(null); 

    useEffect(() => {
        console.log("In useEffect")
        const fetchChannels = async () => {
            try {
                const response = await ApiManager.getChannels();
                if (response) {
                    setChannels(response);
                }
                console.log("Channels");
                console.log(response);
            } catch (error) {
                console.error('Error fetching channels:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchChannels();
    }, []);

    // to update selected Channel as first on change of channels
    useEffect(() => {
        if (channels.length > 0){
            console.log("First channel in list Id: " + channels[0].id);
            dispatch(setSelectedChannel(channels[0].id));
            dispatch(setLoadedChannelsData(channels));
            // Calling loadChannelData for the first youtub channel
            if (firstChannelRef.current) {
                firstChannelRef.current.loadChannelData(); 
            }
        }
        
    }, [channels])

    return (
        <div className='channel-sidebar'>
            <section className="add-button-box">
                <AddButtonForm className="add-button" />
            </section>
            {/* Render YtChannelBox components based on the fetched channels */}
            {loading ? (
                <CircularLoader/>
            ) : (
                channels.map((channel, index) => (
                    <YtChannelBox
                        key={channel.id}
                        ref={index === 0 ? firstChannelRef : null}
                        channelId={channel.id}
                        imgSrc={`${CNN_IMG}`} // Placeholder image
                        chnlName={channel.channel_name}
                    />
                ))
            )}
            <AccountPicBox />
        </div>
    );
};

export default ChannelSidebar;
