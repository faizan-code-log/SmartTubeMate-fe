import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import './css/ChannelSidebar.css';
import YtChannelBox from "./YtChannelBox";
import AccountPicBox from "./AccountPicBox";
import AddButtonForm from "./AddButtonForm";
import ApiManager from "../ApiManager/ApiManager";
import CircularLoader from "./loader";
import { setSelectedChannel } from "../reducer/selectedChannelSlice";
import { setLoadedChannelsData } from "../reducer/channelsDataSlice";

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

    useEffect(() => {
        console.log("In useEffect");
        setLoading(true);
        fetchChannels(dispatch).finally(() => setLoading(false));
    }, [dispatch]);

    // to update selected Channel as first on change of channels
    useEffect(() => {
        if (channels.length > 0) {
            console.log("First channel in list Id: " + channels[0].id);
            dispatch(setSelectedChannel(channels[0].id));
            // Calling loadChannelData for the first YouTube channel
            if (firstChannelRef.current) {
                firstChannelRef.current.loadChannelData(); 
            }
        }
    }, [channels, dispatch]);

    return (
        <div className='channel-sidebar'>
            <section className="add-button-box">
                <AddButtonForm className="add-button" />
            </section>
            {/* Render YtChannelBox components based on the fetched channels */}
            {loading ? (
                <CircularLoader />
            ) : (
                channels.map((channel, index) => (
                    <YtChannelBox
                        key={channel.id}
                        ref={index === 0 ? firstChannelRef : null}
                        channelId={channel.id}
                        imgSrc={channel.img} 
                        chnlName={channel.channel_name}
                    />
                ))
            )}
            <AccountPicBox />
        </div>
    );
};

export default ChannelSidebar;
