import React, {useState, useEffect} from "react";
import './css/YtChannelBox.css';

const YtChannelBox = ({loading, imgSrc, chnlName}) => {
    return(
        <div className="yt-channel-box">
            <Icon loading={loading} imgSrc={imgSrc}/>
            <div className="channel-name">{chnlName}</div>
        </div>
    );
};

const Icon = ({loading, imgSrc}) => {
    const [isloading, setIsloading] = useState(false);

    useEffect(() => {
        // Set an interval to toggle the state value every 1 second
        if(loading){
            const interval = setInterval(() => {
                setIsloading((prev) => !prev); // Toggle the value
            }, 1000);
    
            return () => clearInterval(interval); // Clean up the interval on component unmount
        }
    }, []);

    return (
        <div className={`icon ${isloading ? 'expanded' : 'shrunk'}`}>
            <img 
                src={imgSrc}
                alt="yt channel icon"
                className="yt-icon-pic"
            />
        </div>
    );
};

export default YtChannelBox;