import { useDispatch, useSelector } from "react-redux";
import React from "react";
import ApiManager from "../ApiManager/ApiManager";
import { chatsbeforeLoad, chatsLoadFailed, chatsLoadSuccess } from "../reducer/channelLoadStatusSlice";
import { setCurrentChannelChats } from "../reducer/currentChannelChatsSlice";
import './css/AddNewChatButton.css';
 
const AddNewChatButton = () => {
    const dispatch = useDispatch();
    const selectedChannelId = useSelector((state) => state.selectedChannel.channelId);

    const onClickEvent = async () => {
        if (!selectedChannelId) {
            alert("Please select a channel first");
            return;
        }

        // Add New Chat
        console.log("Add New Chat button pressed for channel:", selectedChannelId);
        try {
            const response = await ApiManager.addNewChat(selectedChannelId);
            if(response){
                dispatch(chatsbeforeLoad());
                const chats = await ApiManager.getChannelChats(selectedChannelId);
                if(chats){
                    dispatch(setCurrentChannelChats(chats));
                    dispatch(chatsLoadSuccess());
                }else{
                    dispatch(chatsLoadFailed());
                }
            }else{
                alert("Error creating New Chat");
            }
        } catch (error) {
            console.error("Error adding new chat:", error);
            alert("Error creating New Chat: " + (error.message || "Unknown error"));
        }
    }

    return (
        <button 
            className="add-new-chat-button"
            onClick={onClickEvent}
            disabled={!selectedChannelId}
        >
            New Chat
        </button>
    );
}

export default AddNewChatButton;