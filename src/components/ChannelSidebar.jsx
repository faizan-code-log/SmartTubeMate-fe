import React from "react";
import './css/ChannelSidebar.css';
import YtChannelBox from "./YtChannelBox";
import AccountPicBox from "./AccountPicBox";
import add from '../assets/add.svg';

const ChannelSidebar = () => {
    return(
        <div className='channel-sidebar'>
            <section className="add-button-box">
                <img src= {add} alt="add" className="add-button"/>
            </section>
            <YtChannelBox/>
            <YtChannelBox/>
            <AccountPicBox/>
        </div>
    );
};

export default ChannelSidebar;