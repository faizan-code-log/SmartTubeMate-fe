import React from "react";
import './css/ChannelSidebar.css';
import YtChannelBox from "./YtChannelBox";
import AccountPicBox from "./AccountPicBox";
import add from '../assets/add.svg';
import AddButtonForm from "./AddButtonForm";

const ChannelSidebar = () => {
    return(
        <div className='channel-sidebar'>
            <section className="add-button-box">
                <AddButtonForm className="add-button"/>
            </section>
            <YtChannelBox loading={true} imgSrc={"https://upload.wikimedia.org/wikipedia/commons/6/66/CNN_International_logo.svg"} chnlName="CNN"/>
            <YtChannelBox loading={false} imgSrc={"https://upload.wikimedia.org/wikipedia/commons/4/41/BBC_Logo_2021.svg"} chnlName="BBC"/>
            <AccountPicBox/>
        </div>
    );
};

export default ChannelSidebar;