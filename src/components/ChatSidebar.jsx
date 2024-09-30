import React from 'react';
import HistoryChatBox from './HistoryChatBox';
import './css/ChatSidebar.css'
import HistoryChatSearchBar from './HistoryChatSearchBar';

const ChatSidebar = () => {
  return (
    <div className="chat-sidebar">
      <HistoryChatSearchBar/>
      <HistoryChatBox text="Create a webapp"/>
      <HistoryChatBox text="Give recipe of Biryani"/>
    </div>
  );
};

export default ChatSidebar;
