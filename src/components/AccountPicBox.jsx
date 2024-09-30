import React from "react";
import accountpic from '../assets/account-pic.svg';
import './css/YtChannelBox.css';

const AccountPicBox = () => {
    return(
        <div className='yt-channel-box account-pic-box'>
            <img 
                src= {accountpic}
                alt="profile picture"
                className="profile-pic"
            />
        </div>
    );
};

export default AccountPicBox;