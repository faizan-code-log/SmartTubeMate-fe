import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import HistoryChatSearchBar from './HistoryChatSearchBar';
import HistoryChatBox from './HistoryChatBox';
import CircularLoader from './loader';
import AddNewChatButton from './AddNewChatButton';
import { X } from 'lucide-react';
import './css/ChatSidebar.css'

const ChatSidebar = ({ isChatSidebarOpen, onToggleChatSidebar }) => {
  const selectedChannelChatsStatus = useSelector((state) => state.selectedChannelLoadStatus.chatsStatus);
  const currentChannelChats = useSelector((state) => state.currentChannelChats.chats);
  const chats = ["Create a webapp", "Give recipe of Biryani"];
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 767;

  return (
    <div className="chat-sidebar">
      {/* Mobile Close Button */}
      {isMobile && (
        <button 
          className="chat-sidebar-mobile-close"
          onClick={onToggleChatSidebar}
          aria-label="Close chat sidebar"
        >
          <X size={20} />
        </button>
      )}
      <AddNewChatButton/> 
      <div className="chat-sidebar-content">
        <HistoryChatSearchBar/>
        {(selectedChannelChatsStatus==0) 
            ? (<CircularLoader/>) 
            : (selectedChannelChatsStatus==1)
            ? ( currentChannelChats.length > 0
              ? currentChannelChats.map((chat) => (
                  <HistoryChatBox 
                    key={chat.id} 
                    ChatId={chat.id} 
                    text={chat.previewText}
                    onMobileChatSelect={isMobile && isChatSidebarOpen ? onToggleChatSidebar : undefined}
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
