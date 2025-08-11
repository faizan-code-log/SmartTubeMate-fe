import React from 'react';
import bin from '../assets/bin.svg';
import './css/HistoryChatBox.css'
import { useDispatch, useSelector } from 'react-redux';
import { conversationbeforeLoad, conversationLoadFailed, conversationLoadSuccess } from '../reducer/chatLoadStatusSlice';
import { setSelectedChat } from '../reducer/selectedChatSlice';
import { setCurrentChatConversation } from '../reducer/currentChatConversationSlice';
import ApiManager from '../ApiManager/ApiManager';
import { cn } from "@/lib/utils"; 


const HistoryChatBox = ({ChatId, text}) => {
  const selectedChat = useSelector((state) => state.selectedChat.ChatId);
  const selectedChannel = useSelector((state) => state.selectedChannel.channelId);
  const dispatch = useDispatch();



  const loadChatConversation = async () => {
    console.log(`HistoryChatBox clicked, chat Id: ${ChatId}`);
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
  
  return (
    <div className=
        {cn("history-chat-box", selectedChat && "hover-effect")}
    >
        <section className='history-text' onClick={loadChatConversation}>{text}...</section>
        <img
            src= {bin}
            alt="bin"
            className="bin-image"
        />
    </div>
  );
};

export default HistoryChatBox;
