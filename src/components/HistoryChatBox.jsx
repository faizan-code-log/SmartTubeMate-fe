import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import './css/HistoryChatBox.css'
import { useDispatch, useSelector } from 'react-redux';
import { conversationbeforeLoad, conversationLoadFailed, conversationLoadSuccess } from '../reducer/chatLoadStatusSlice';
import { setSelectedChat } from '../reducer/selectedChatSlice';
import { setCurrentChatConversation } from '../reducer/currentChatConversationSlice';
import ApiManager from '../ApiManager/ApiManager';
import { cn } from "@/lib/utils";
import ConfirmationDialog from './ConfirmationDialog'; 


const HistoryChatBox = ({ChatId, text, onMobileChatSelect}) => {
  const selectedChat = useSelector((state) => state.selectedChat.chatId); 
  const selectedChannel = useSelector((state) => state.selectedChannel.channelId);
  const dispatch = useDispatch();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const isSelected = selectedChat === ChatId; // Proper comparison

  const loadChatConversation = async () => {
    console.log(`HistoryChatBox clicked, chat Id: ${ChatId}`);
    
    // On mobile, close chat sidebar when chat is selected
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 767;
    if (isMobile && onMobileChatSelect) {
      onMobileChatSelect();
    }
    
    dispatch(setSelectedChat(ChatId))
    dispatch(conversationbeforeLoad());
    const conversation = await ApiManager.getConversation(selectedChannel, ChatId);
    if(conversation){
        dispatch(setCurrentChatConversation(conversation));
        dispatch(conversationLoadSuccess());
    }else{
        dispatch(conversationLoadFailed());
    }
  }

  const handleDeleteClick = (e) => {
    e.stopPropagation(); // Prevent triggering the chat load
    setShowDeleteDialog(true);
  }

  const handleDeleteConfirm = async () => {
    try {
      // TODO: Implement delete chat API call when endpoint is available
      // await ApiManager.deleteChat(selectedChannel, ChatId);
      console.log(`Delete chat: ${ChatId} for channel: ${selectedChannel}`);
      // After deletion, reload chats
      // const chats = await ApiManager.getChannelChats(selectedChannel);
      // dispatch(setCurrentChannelChats(chats));
    } catch (error) {
      console.error('Error deleting chat:', error);
      alert('Error deleting chat: ' + (error.message || 'Unknown error'));
    }
  }
  
  return (
    <div className={cn("history-chat-box", isSelected && "hover-effect")}
    >
        <section className='history-text' onClick={loadChatConversation}>{text}...</section>
        <button
            className="bin-image"
            onClick={handleDeleteClick}
            title="Delete chat"
            aria-label="Delete chat"
        >
            <Trash2 size={16} />
        </button>
        
        <ConfirmationDialog
            isOpen={showDeleteDialog}
            onClose={() => setShowDeleteDialog(false)}
            onConfirm={handleDeleteConfirm}
            title="Delete Chat"
            message="Are you sure you want to delete this chat? This action cannot be undone."
            confirmText="Delete"
            cancelText="Cancel"
        />
    </div>
  );
};

export default HistoryChatBox;
