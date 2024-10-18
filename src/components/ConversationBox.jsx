import React, { useEffect } from "react";
import './css/ConversationBox.css'
import Message from "./Message";
import CircularLoader from "./loader";
import { useSelector } from "react-redux";

const ConversationBox = () => {
    const currentChatConversation = useSelector((state) => state.currentChatConversation.conversation);
    const chatLoadStatus = useSelector((state) => state.selectedChatLoadStatus.conversationStatus);

    function updateScroll(){
        var element = document.getElementById("conversationBox");
        element.scrollTop = element.scrollHeight;
    }

    useEffect(()=> {
        // console.log("In useEffect currentChatConversation")
        // console.log(currentChatConversation);
        updateScroll();
    }, [currentChatConversation]);

    const printConversation = () => {
        console.log(currentChatConversation);
    }

    return(
        <div id="conversationBox" className="conversation-box" onClick={printConversation}>
            {(chatLoadStatus==0) 
          ? (<CircularLoader/>) 
          : (chatLoadStatus==1)
          ? ( currentChatConversation.length > 0
            ? currentChatConversation.map((message) => (
                <Message msgType={message.msgType} msgText={message.msgText}
                />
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