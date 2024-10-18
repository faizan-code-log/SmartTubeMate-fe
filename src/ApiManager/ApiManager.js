import { toast } from "react-toastify"
import ENDPOINTS from "./EndPoints";
import ApiMethods from "./ApiMethods";

const BASE_URL = 'http://localhost:8000';

class ApiManager{
    static addChannel = async (channelUrl) => {
        const url = `${BASE_URL}/${ENDPOINTS.ADD_CHANNEL(channelUrl)}`;
        console.log("Add Channel, API call: " + url)
        try {
            const response = await ApiMethods.post(url)
            console.log("API reponse: " + JSON.stringify(response))
            if (response.status === 'success') {
                const data = await response
                if(data.message === 'Channel added successfully'){
                    alert('Channel added successfully: ' + JSON.stringify(data.Channel.channel_name));
                    return data.Channel;
                }
                else if (data.message === 'Channel already present') {
                    alert(data.message);
                }
            } else if (response.status === 'error') {
                alert('Incorrect channel URL');
            } else {
                alert('Some Error Occurred:' + response.statusText);
            }
        } catch (error) {
            alert('Internal Server Error: ' + error);
        }
    }

    static getChannels = async () => {
        const url = `${BASE_URL}/${ENDPOINTS.GET_CHANNELS_LIST()}`;
        console.log("Get Channels List, API call: " + url)
        try {
            const response = await ApiMethods.get(url)
            console.log("API reponse: " + JSON.stringify(response))
            console.log(response)
            if (response.status === 'success') {
                // alert(response.status);
                const channel_map = response.Channels
                return channel_map
            } else {
                alert('Some Error Occurred:' + response.statusText);
            }
        } catch (error) {
            alert('Internal Server Error: ' + error);
        }
    }

    static updateChannel = async (channelId) => {
        const url = `${BASE_URL}/${ENDPOINTS.UPDATE_CHANNEL(channelId)}`;
        console.log("Update Channel, API call: " + url)
        try {
            const response = await ApiMethods.get(url)
            console.log("API reponse: " + JSON.stringify(response))
            console.log(response)
            if (response.status === 'Success') {
                alert(response.message)
            } else {
                alert('Error:' + response.detail);
            }
        } catch (error) {
            alert('Internal Server Error: ' + error);
        }
    }

    static loadAChannel = async (channelId) => {
        const url = `${BASE_URL}/${ENDPOINTS.LOAD_A_CHANNEL(channelId)}`;
        console.log("Loading a Channel, API call: " + url);
        try {
            const response = await ApiMethods.post(url);
            console.log("Loading a Channel API reponse: " + JSON.stringify(response));
            if (response.status === "success") {
                // alert(response.status);
                return true;
            } else {
                alert("Error: " + response.detail);
                return false;
            }
        } catch (error) {
            alert('Internal Server Error: ' + error);
        }
    }

    static getChannelChats = async (channelId) => {
        const url = `${BASE_URL}/${ENDPOINTS.GET_CHANNEL_CHATS(channelId)}`;
        console.log("Loading Channel Chats, API call: " + url);
        try{
            const response = await ApiMethods.get(url);
            console.log("Loading Channel Chats API response: " + JSON.stringify(response))
            if(response.status === "success"){
                return response.Chats;
            }else{
                return false
            }
        } catch(error){
            alert('Internal Server Error: ' + error);
        }
    }

    static addNewChat = async (channelId) => {
        const url = `${BASE_URL}/${ENDPOINTS.ADD_NEW_CHAT(channelId)}`
        console.log("Adding New chat, API call: " + url);
        try{
            const response = await ApiMethods.post(url);
            console.log("Adding New Chat, API response: " + JSON.stringify(response))
            if(response.status === "success"){
                return true;
            }else{
                return false;
            }
        } catch(error){
            alert('Internal Server Error: ' + error);
        }
    }

    static getConversation = async (channelId, ChatId) => {
        const url = `${BASE_URL}/${ENDPOINTS.GET_CONVERSATION(channelId, ChatId)}`
        console.log("Getting Conversation, API call: " + url);
        try{
            const response = await ApiMethods.get(url);
            console.log("Getting Conversation, API response: " + JSON.stringify(response))
            if(response.status === "success"){
                return response.conversation;
            }else{
                return false;
            }
        } catch(error){
            alert('Internal Server Error: ' + error);
        }
    }

    // static getQueryWebSocket = async (channelId, chatId) => {
    //     const url = ENDPOINTS.GET_QUERY_WEBSOCKET(channelId, chatId);
    //     console.log("Passing Query, WebSocket call: " + url);
    //     try{
    //         return new WebSocket(url);
    //     }catch(error){
    //         console.log("Error opening a websocket connection");
    //     }
    // }

    static getQueryWebSocket = (channelId, chatId) => {
        const url = `ws://localhost:8000/ws/chat/${channelId}/${chatId}`;
        console.log("COMPARE")
        console.log(ENDPOINTS.GET_QUERY_WEBSOCKET(channelId, chatId))
        console.log(url)
        return new WebSocket(url);
    };
}

export default ApiManager;