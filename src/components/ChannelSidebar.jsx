import React, {useState, useEffect} from "react";
import './css/ChannelSidebar.css';
import YtChannelBox from "./YtChannelBox";
import AccountPicBox from "./AccountPicBox";
import AddButtonForm from "./AddButtonForm";
import ApiManager from "../ApiManager/ApiManager";

const CNN_IMG = "https://upload.wikimedia.org/wikipedia/commons/6/66/CNN_International_logo.svg"
const BBC_IMG = "https://upload.wikimedia.org/wikipedia/commons/4/41/BBC_Logo_2021.svg"

const ChannelSidebar = () => {
    const [channels, setChannels] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log("In useEffect")
        const fetchChannels = async () => {
            try {
                const response = await ApiManager.getChannels();
                if (response) {
                    console.log("Channels")
                    console.log(response)
                    setChannels(response);
                }
            } catch (error) {
                console.error('Error fetching channels:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchChannels();
    }, []);

    return (
        <div className='channel-sidebar'>
            <section className="add-button-box">
                <AddButtonForm className="add-button" />
            </section>
            {/* Render YtChannelBox components based on the fetched channels */}
            {loading ? (
                <p>Loading...</p>
            ) : (
                channels.map((channel) => (
                    <YtChannelBox
                        key={channel.id}
                        loading={false}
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
