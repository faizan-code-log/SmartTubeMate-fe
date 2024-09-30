import React from "react";
import './css/ChatLayout.css';
import Header from './Header';
import ConversationBox from "./ConversationBox";
import QueryBox from "./QueryBox";

const ChatLayout = () => {
    return(
        <div className="chat-layout">
            <Header/>
            <ConversationBox/>
            <QueryBox/>
        </div>
    );
};

export default ChatLayout;