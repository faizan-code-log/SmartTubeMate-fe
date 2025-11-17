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
      <AddNewChatButton/> 
      <div className="chat-sidebar-content">
        <HistoryChatSearchBar/>
        {(selectedChannelChatsStatus==0) 
            ? (<CircularLoader/>) 
            : (selectedChannelChatsStatus==1)
            ? ( currentChannelChats.length > 0
              ? currentChannelChats.map((chat) => (
                  <HistoryChatBox key={chat.id} ChatId={chat.id} text={chat.previewText}
                  />
                ))
              : <div className="no-chats-message">No chat Available</div>
            )
            : (selectedChannelChatsStatus==-1)
            ? (
              <div className="error-message">Error loading Chats</div>
            )
            : <div>Default</div>
        }
      </div>
    </div>
  );
};

export default ChatSidebar;
