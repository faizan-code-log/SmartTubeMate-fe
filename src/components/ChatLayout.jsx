import React from "react";
import './css/ChatLayout.css';
import ConversationBox from "./ConversationBox";
import QueryBox from "./QueryBox";

const ChatLayout = () => {
    return (
        <div className="chat-layout">
            <ConversationBox/>
            <QueryBox />
        </div>
    );
};

export default ChatLayout;
