import { createSlice } from "@reduxjs/toolkit";

export const chatLoadStatusSlice = createSlice({
    name : 'chatLoadStatusSlice',
    initialState: { conversationStatus: 1},
    reducers: {
        conversationbeforeLoad: (state) => {
            console.log("In conversationbeforeLoad");
            state.conversationStatus = 0;
            console.log("status ====" + state.conversationStatus);
        },
        conversationLoadFailed: (state) => {
            console.log("In conversationLoadFailed");
            state.conversationStatus = -1;
            console.log("status ====" + state.conversationStatus);
        },
        conversationLoadSuccess: (state) => {
            console.log("In conversationLoadSuccess");
            state.conversationStatus = 1;
            console.log("status ====" + state.conversationStatus);
        },
    }
})

export const { conversationbeforeLoad, conversationLoadFailed, conversationLoadSuccess} = chatLoadStatusSlice.actions;
export default chatLoadStatusSlice.reducer;
