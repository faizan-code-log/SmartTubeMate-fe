import { createSlice } from "@reduxjs/toolkit";

export const selectedChatSlice = createSlice({
    name: 'selectedChatSlice',
    initialState: {chatId : 1}, 
    reducers: {
        setSelectedChat: (state, action) => {
            state.chatId = action.payload; // Setting selected Chat Id
            console.log("Selected chat is: " + state.chatId);
          },
    }
})

export const { setSelectedChat } = selectedChatSlice.actions;
export default selectedChatSlice.reducer;