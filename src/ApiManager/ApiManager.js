import ENDPOINTS from "./EndPoints";
import ApiMethods from "./ApiMethods";

const BASE_URL = 'http://localhost:8000';

class ApiManager{
    static addChannel = async (channelUrl) => {
        const url = `${BASE_URL}/${ENDPOINTS.ADD_CHANNEL(channelUrl)}`;
        console.log("Add Channel API call: " + url)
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
        console.log("Get Channels List API call: " + url)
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
}

export default ApiManager;