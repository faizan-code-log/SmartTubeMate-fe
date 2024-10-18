import { Button } from "@material-tailwind/react";
import { useDispatch, useSelector } from "react-redux";
import React from "react";
import ApiManager from "../ApiManager/ApiManager";
import { chatsbeforeLoad, chatsLoadFailed, chatsLoadSuccess } from "../reducer/channelLoadStatusSlice";
import { setCurrentChannelChats } from "../reducer/currentChannelChatsSlice";
 
const AddNewChatButton = () => {
    const dispatch = useDispatch();
    const selectedChannelId = useSelector((state) => state.selectedChannel.channelId);

    const onClickEvent = async () => {
        // Add New Chat
        console.log("Add New Chat button pressed");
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
    }

  return <Button 
            className="bg-[var(--border-primary)] text-black w-52 h-8 mx-6 my-2 mt-auto rounded-2xl" onClick={onClickEvent}
        >
            New Chat
        </Button>;
}

export default AddNewChatButton;