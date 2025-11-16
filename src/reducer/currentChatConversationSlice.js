import { createSlice } from "@reduxjs/toolkit";

export const currentChatConversationSlice = createSlice({
    name: 'currentChatConversationSlice',
    initialState: {
        maxId: 0,
        conversation: [],
        isLoading: false,
        error: null
    }, 
    reducers: {
        setCurrentChatConversation: (state, action) => {
            state.conversation = action.payload; // Setting selected Chat's conversation
            state.isLoading = false;
            state.error = null;
        },
        
        clearConversation: (state) => {
            state.conversation = [];
            state.maxId = 0;
            state.isLoading = false;
            state.error = null;
        },
        
        setConversationLoading: (state, action) => {
            state.isLoading = action.payload;
        },
        
        setConversationError: (state, action) => {
            state.error = action.payload;
            state.isLoading = false;
        },
        
        addNewMessageToConversation: (state, action) => {
            // Find the max ID in the existing conversation
            const max_Id = state.conversation.reduce((max, msg) => Math.max(max, msg.id), 0);
            state.maxId = max_Id;
            const newMessage = {
                id: state.maxId + 1,
                msgType: action.payload.msgType,
                msgText: action.payload.msgText,
                metadata: action.payload.metadata,
            };
            state.conversation.push(newMessage);
        },

        addCharacterToMessage: (state, action) => {
            console.log("Max Id: " + state.maxId);
            // Find the message with the given id and msgType
            const message = state.conversation.find(
                (msg) => msg.id === state.maxId+1       // gujar
            );
            
            if (message) {
                // Append the character to the message's msgText
                message.msgText += action.payload;
            }
        },
    }
})

export const { 
    setCurrentChatConversation, 
    addNewMessageToConversation, 
    addCharacterToMessage,
    clearConversation,
    setConversationLoading,
    setConversationError
} = currentChatConversationSlice.actions;
export default currentChatConversationSlice.reducer;