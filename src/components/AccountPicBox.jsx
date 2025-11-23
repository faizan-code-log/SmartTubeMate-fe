import React from "react";
import { User } from 'lucide-react';
import './css/YtChannelBox.css';

const AccountPicBox = () => {
    return(
        <div className='yt-channel-box account-pic-box'>
            <User 
                size={20}
                className="profile-icon"
            />
        </div>
    );
};

export default AccountPicBox;