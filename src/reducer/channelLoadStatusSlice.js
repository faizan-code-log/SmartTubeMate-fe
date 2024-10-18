import { createSlice } from '@reduxjs/toolkit';

export const channelLoadStatusSlice = createSlice({
  name: 'selectedChannelLoadStatus',
  initialState: { chatsStatus: 0, objStatus : 0},
  reducers: {
    chatsbeforeLoad: (state) => {
        console.log("In chatsbeforeLoad");
        state.chatsStatus = 0;
        console.log("status ====" + state.chatsStatus);
    },
    chatsLoadFailed: (state) => {
        console.log("In chatsLoadFailed");
        state.chatsStatus = -1;
        console.log("status ====" + state.chatsStatus);
    },
    chatsLoadSuccess: (state) => {
        console.log("In chatsLoadSuccess");
        state.chatsStatus = 1;
        console.log("status ====" + state.chatsStatus);
    },
    /////
    ObjbeforeLoad: (state) => {
        console.log("In ObjbeforeLoad");
        state.objStatus = 0;
        console.log("status ====" + state.objStatus);
    },
    ObjLoadFailed: (state) => {
        console.log("In ObjLoadFailed");
        state.objStatus = -1;
        console.log("status ====" + state.objStatus);
    },
    ObjLoadSuccess: (state) => {
        console.log("In ObjLoadSuccess");
        state.objStatus = 1;
        console.log("status ====" + state.objStatus);
    }
  },
});

export const { chatsbeforeLoad, chatsLoadFailed, chatsLoadSuccess, ObjbeforeLoad, ObjLoadFailed, ObjLoadSuccess } = channelLoadStatusSlice.actions;
export default channelLoadStatusSlice.reducer;
