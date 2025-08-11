import { createSlice } from "@reduxjs/toolkit";

export const channelsDataSlice = createSlice({
    name: 'channelsDataSlice',
    initialState: {channels :  []}, 
    reducers: {
        setLoadedChannelsData: (state, action) => {
            state.channels = action.payload; // Setting loaded channels data
          }
    }
});

export const { setLoadedChannelsData } = channelsDataSlice.actions;
export default channelsDataSlice.reducer;