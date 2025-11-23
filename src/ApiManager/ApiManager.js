import { toast } from "react-toastify"
import ENDPOINTS from "./EndPoints";
import ApiMethods from "./ApiMethods";

// Dynamically determine API base URL based on current hostname
// This allows the app to work when accessed via network IP (e.g., from mobile)
const getBaseUrl = () => {
    // In development, use the current hostname (works for both localhost and network IP)
    // In production, you might want to use an environment variable
    const hostname = window.location.hostname;
    const apiPort = import.meta.env.VITE_API_PORT || '8000';
    
    // If accessing via localhost, use localhost for API
    // If accessing via IP (192.168.x.x), use the same IP for API
    return `http://${hostname}:${apiPort}`;
};

const BASE_URL = getBaseUrl();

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
            const fetchResponse = await fetch(url, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            });
            
            // Check if response is ok before parsing JSON
            if (!fetchResponse.ok && fetchResponse.status !== 202) {
                const errorText = await fetchResponse.text();
                let errorData;
                try {
                    errorData = JSON.parse(errorText);
                } catch {
                    errorData = { detail: errorText || `HTTP ${fetchResponse.status}` };
                }
                throw new Error(errorData.detail || `HTTP ${fetchResponse.status}: ${fetchResponse.statusText}`);
            }
            
            const response = await fetchResponse.json();
            console.log("Update Channel API response:", {
                status: fetchResponse.status,
                response: JSON.stringify(response)
            });
            
            // Check if it's the new background job API (status 202)
            if (fetchResponse.status === 202 && response.status === 'accepted') {
                // Validate required fields
                if (!response.job_id) {
                    throw new Error('Missing job_id in response');
                }
                
                // Return job info for polling
                return {
                    jobId: response.job_id,
                    channelId: response.channel_id || channelId,
                    message: response.message || 'Channel update job started',
                    statusEndpoint: response.status_endpoint || `jobs/${response.job_id}/status`
                };
            } 
            // Legacy API response handling (for backward compatibility)
            else if (response.status === 'Success') {
                alert(response.message);
                return { success: true, message: response.message };
            } else {
                const errorMsg = response.detail || response.message || 'Unknown error';
                alert('Error: ' + errorMsg);
                return { success: false, error: errorMsg };
            }
        } catch (error) {
            console.error("Update Channel Error:", error);
            const errorMsg = error.message || 'Internal Server Error';
            alert('Failed to start channel update: ' + errorMsg);
            return { success: false, error: errorMsg };
        }
    }

    static getJobStatus = async (jobId) => {
        const url = `${BASE_URL}/${ENDPOINTS.GET_JOB_STATUS(jobId)}`;
        console.log("Get Job Status, API call: " + url);
        try {
            const fetchResponse = await fetch(url, {
                method: 'GET',
                headers: { 'Content-Type': 'application/json' },
            });
            
            if (!fetchResponse.ok) {
                const errorText = await fetchResponse.text();
                let errorData;
                try {
                    errorData = JSON.parse(errorText);
                } catch {
                    errorData = { detail: errorText || `HTTP ${fetchResponse.status}` };
                }
                throw new Error(errorData.detail || `HTTP ${fetchResponse.status}: ${fetchResponse.statusText}`);
            }
            
            const response = await fetchResponse.json();
            console.log("Job Status API response:", JSON.stringify(response));
            return response;
        } catch (error) {
            console.error("Get Job Status Error:", error);
            throw error;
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

    /**
     * Stream chat response using Server-Sent Events (SSE)
     * @param {number} channelId - Channel ID
     * @param {number} chatId - Chat ID
     * @param {string} query - User query
     * @param {Object} callbacks - Callback functions for handling events
     * @param {Function} callbacks.onMetadata - Called when metadata is received
     * @param {Function} callbacks.onToken - Called for each token/character received
     * @param {Function} callbacks.onComplete - Called when streaming is complete
     * @param {Function} callbacks.onError - Called when an error occurs
     * @returns {Promise<void>}
     */
    static streamChatResponse = async (channelId, chatId, query, callbacks) => {
        const url = `${BASE_URL}/${ENDPOINTS.STREAM_CHAT_RESPONSE(channelId, chatId)}`;
        console.log("Streaming Chat Response, API call: " + url);
        
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ query }),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';

            // Process SSE messages in real-time as they arrive
            while (true) {
                const { done, value } = await reader.read();
                
                if (done) {
                    // Process any remaining data in buffer before exiting
                    if (buffer.trim()) {
                        // Try to process remaining buffer as a final message
                        const lines = buffer.split('\n');
                        let currentEvent = 'message';
                        let currentData = '';
                        for (const line of lines) {
                            if (line.startsWith('event:')) {
                                currentEvent = line.substring(6).trim();
                            } else if (line.startsWith('data:')) {
                                currentData = line.substring(5).trim();
                            }
                        }
                        if (currentData) {
                            try {
                                const jsonData = JSON.parse(currentData);
                                if (jsonData.token && callbacks.onToken) {
                                    callbacks.onToken(jsonData.token);
                                }
                            } catch (e) {
                                // Ignore parse errors for incomplete final message
                            }
                        }
                    }
                    break;
                }

                // Decode the chunk and add to buffer immediately
                buffer += decoder.decode(value, { stream: true });
                
                // Process ALL complete SSE messages immediately (messages end with \n\n)
                // This ensures we stream tokens as soon as they arrive, not after the entire response
                let messageEndIndex;
                while ((messageEndIndex = buffer.indexOf('\n\n')) !== -1) {
                    // Extract one complete message
                    const completeMessage = buffer.substring(0, messageEndIndex);
                    buffer = buffer.substring(messageEndIndex + 2); // Remove processed message + \n\n
                    
                    if (!completeMessage.trim()) continue; // Skip empty messages
                    
                    // Parse the complete message immediately
                    let currentEvent = 'message'; // Default event type
                    let currentData = '';
                    
                    const lines = completeMessage.split('\n');
                    for (const line of lines) {
                        if (line.startsWith('event:')) {
                            currentEvent = line.substring(6).trim();
                        } else if (line.startsWith('data:')) {
                            currentData = line.substring(5).trim();
                        }
                    }
                    
                    // Process the data immediately - this streams to user in real-time
                    if (currentData) {
                        try {
                            const jsonData = JSON.parse(currentData);
                            
                            if (currentEvent === 'metadata') {
                                if (callbacks.onMetadata && jsonData.metadata) {
                                    callbacks.onMetadata(jsonData.metadata);
                                }
                            } else if (currentEvent === 'complete') {
                                if (callbacks.onComplete) {
                                    callbacks.onComplete();
                                }
                                return; // Streaming is complete
                            } else if (currentEvent === 'error') {
                                if (callbacks.onError) {
                                    callbacks.onError(jsonData.error || 'Unknown error');
                                }
                                return;
                            } else if (jsonData.token) {
                                // Stream token immediately to user - no buffering
                                if (callbacks.onToken) {
                                    callbacks.onToken(jsonData.token);
                                }
                            }
                        } catch (e) {
                            // If parsing fails, treat as plain text token (fallback)
                            if (currentEvent === 'message' && currentData && callbacks.onToken) {
                                callbacks.onToken(currentData);
                            }
                        }
                    }
                }
                // At this point, buffer only contains incomplete messages (waiting for \n\n)
                // Complete messages have been processed and streamed immediately
            }
        } catch (error) {
            console.error("Error streaming chat response:", error);
            if (callbacks.onError) {
                callbacks.onError(error.message || 'Failed to stream response');
            }
        }
    };
}

export default ApiManager;