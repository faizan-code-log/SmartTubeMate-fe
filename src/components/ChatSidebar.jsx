import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import HistoryChatSearchBar from './HistoryChatSearchBar';
import HistoryChatBox from './HistoryChatBox';
import CircularLoader from './loader';
import AddNewChatButton from './AddNewChatButton';
import './css/ChatSidebar.css'

const ChatSidebar = () => {
  const selectedChannelChatsStatus = useSelector((state) => state.selectedChannelLoadStatus.chatsStatus);
  const currentChannelChats = useSelector((state) => state.currentChannelChats.chats);
  const chats = ["Create a webapp", "Give recipe of Biryani"];

  return (
    <div className="chat-sidebar">
      <HistoryChatSearchBar/>
      {(selectedChannelChatsStatus==0) 
          ? (<CircularLoader/>) 
          : (selectedChannelChatsStatus==1)
          ? ( currentChannelChats.length > 0
            ? currentChannelChats.map((chat) => (
                <HistoryChatBox ChatId={chat.id} text={chat.previewText}
                />
                // <div> {chat.id} </div>
            ))
            : <div>No chat Available</div>                                                    //<HistoryChatBox text="New Chat.." />
          )
          : (selectedChannelChatsStatus==-1)
          ? (
            <div>Error loading Chats</div>
          )
          : <div>Default</div>
      }
      <AddNewChatButton/> 
    </div>
  );
};

export default ChatSidebar;
