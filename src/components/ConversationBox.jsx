import React, { useEffect, useState } from "react";
import './css/ConversationBox.css'
import Message from "./Message";
import CircularLoader from "./loader";
import { useSelector } from "react-redux";
import YouTubeVideoCarousel from "./YoutubeVideoCarousel";
import { Eye, EyeOff } from 'lucide-react';

const ConversationBox = () => {
    const currentChatConversation = useSelector((state) => state.currentChatConversation.conversation);
    const chatLoadStatus = useSelector((state) => state.selectedChatLoadStatus.conversationStatus);
    const [visibleVideos, setVisibleVideos] = useState(new Set()); // Track which message videos are visible

    function updateScroll(){
        var element = document.getElementById("conversationBox");
        element.scrollTop = element.scrollHeight;
    }

    useEffect(()=> {
        // console.log("In useEffect currentChatConversation")
        // console.log(currentChatConversation);
        updateScroll();
        // Initialize all videos as visible by default
        const videoMessageIds = currentChatConversation
            .map((msg, idx) => msg.msgType === 2 && msg.metadata ? idx : null)
            .filter(id => id !== null);
        setVisibleVideos(new Set(videoMessageIds));
    }, [currentChatConversation]);

    const toggleVideoVisibility = (messageIndex) => {
        setVisibleVideos(prev => {
            const newSet = new Set(prev);
            if (newSet.has(messageIndex)) {
                newSet.delete(messageIndex);
            } else {
                newSet.add(messageIndex);
            }
            return newSet;
        });
    };

    const printConversation = () => {
        console.log(currentChatConversation);
    }

    return(
        <div id="conversationBox" className="conversation-box" onClick={printConversation}>
            {(chatLoadStatus==0) 
          ? (<CircularLoader/>) 
          : (chatLoadStatus==1)
          ? ( currentChatConversation.length > 0
            ? currentChatConversation.map((message, index) => (
                <div key={index} className="message-container">
                    {(message.msgType === 2 && message.metadata) && (
                        <div className="video-section-wrapper">
                            <button
                                className="video-toggle-button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleVideoVisibility(index);
                                }}
                                title={visibleVideos.has(index) ? "Hide videos" : "Show videos"}
                            >
                                {visibleVideos.has(index) ? (
                                    <EyeOff size={18} />
                                ) : (
                                    <Eye size={18} />
                                )}
                            </button>
                            {visibleVideos.has(index) && (
                                <YouTubeVideoCarousel videos={message.metadata} />
                            )}
                        </div>
                    )}
                    <Message msgType={message.msgType} msgText={message.msgText} />
                </div>
            ))
            : <div>No Conversation Available</div>                                                    //<HistoryChatBox text="New Chat.." />
          )
          : (chatLoadStatus==-1)
          ? (
            <div>Error loading Conversation</div>
          )
          : <div>Default</div>
      }
        </div>
    );
};

export default ConversationBox;