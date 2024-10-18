import { configureStore } from '@reduxjs/toolkit';
import channelDataSlice from './reducer/channelsDataSlice';
import selectedChannelSlice from './reducer/selectedChannelSlice';
import channelLoadStatusSlice from './reducer/channelLoadStatusSlice';
import currentChannelChatsSlice from './reducer/currentChannelChatsSlice';
import selectedChatSlice from './reducer/selectedChatSlice';
import chatLoadStatusSlice from './reducer/chatLoadStatusSlice';
import currentChatConversationSlice from './reducer/currentChatConversationSlice';

export const store = configureStore({
  reducer: {
    // All Channels List
    channelData : channelDataSlice,
    // Current Channel
    selectedChannel: selectedChannelSlice,
    selectedChannelLoadStatus: channelLoadStatusSlice,
    currentChannelChats: currentChannelChatsSlice,
    // Current Chat
    selectedChat: selectedChatSlice,
    selectedChatLoadStatus: chatLoadStatusSlice,
    currentChatConversation: currentChatConversationSlice,
  },
});
