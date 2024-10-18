import React, { useState } from "react";
import './css/ChatLayout.css';
import Header from './Header';
import ConversationBox from "./ConversationBox";
import QueryBox from "./QueryBox";

const ChatLayout = () => {
    const [showHeader, setShowHeader] = useState(true); // Initially show header

    return (
        <div className="chat-layout">
            <Header isVisible={showHeader}/>
            <ConversationBox/>
            <QueryBox setShowHeader={setShowHeader} />
        </div>
    );
};

export default ChatLayout;
