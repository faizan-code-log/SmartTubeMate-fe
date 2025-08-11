import { createSlice } from "@reduxjs/toolkit";

export const currentChannelChatsSlice = createSlice({
    name: 'currentChannelChatsSlice',
    initialState: {chats :  []}, 
        reducers: {
        setCurrentChannelChats: (state, action) => {
            state.chats = action.payload; // Setting selected Channel's chats
          },
    }
})

export const { setCurrentChannelChats } = currentChannelChatsSlice.actions;
export default currentChannelChatsSlice.reducer;