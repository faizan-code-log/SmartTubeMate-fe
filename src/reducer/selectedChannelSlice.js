import { createSlice} from "@reduxjs/toolkit";

export const selectedChannelSlice = createSlice({
    name: 'selectedChannelSlice',
    initialState: {channelId : 6}, 
    reducers: {
        setSelectedChannel: (state, action) => {
            state.channelId = action.payload; // Setting selected Channel Id
            console.log("Selected channel is: " + state.channelId);
          },
    }
})

export const { setSelectedChannel } = selectedChannelSlice.actions;
export default selectedChannelSlice.reducer;