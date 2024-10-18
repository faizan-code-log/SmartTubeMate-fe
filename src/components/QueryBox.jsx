// // import React, { useState, useEffect} from 'react';
// // import './css/ChatLayout.css';
// // import newsIcon from '../assets/news-icon.svg';
// // import submitIcon from '../assets/upload-icon.svg';
// // import { useSelector } from 'react-redux';
// // import ApiManager from '../ApiManager/ApiManager';

// // const QueryBox = ({setShowHeader}) => {
// //     const selectedChannel = useSelector((state) => state.selectedChannel.channelId);
// //     const selectedChat = useSelector((state) => state.selectedChat.chatId);
// //     const [query, setQuery] = useState('');
// //     const [messages, setMessages] = useState([]);
// //     const [ws, setWs] = useState(null);

// //     useEffect(() => {
// //         // Initialize the WebSocket connection when the component mounts
// //         const websocket = ApiManager.getQueryWebSocket(selectedChannel, selectedChat);

// //         websocket.onopen = () => {
// //             console.log("WebSocket connection opened");
// //         };

// //         websocket.onmessage = (event) => {
// //             const data = event.data;
// //             try {
// //                 // Check if the message is JSON (e.g., metadata)
// //                 const json = JSON.parse(data);
// //                 if (json.status === "success") {
// //                     console.log("Metadata received:", json.metadata);
// //                 }
// //             } catch (e) {
// //                 console.log("Response: " + data)
// //                 // Otherwise, it's a streaming response (plain text)
// //                 setMessages((prevMessages) => [...prevMessages, data]);
// //             }
// //         };

// //         websocket.onclose = () => {
// //             console.log("WebSocket connection closed");
// //         };

// //         websocket.onerror = (error) => {
// //             console.error("WebSocket error:", error);
// //         };

// //         setWs(websocket);

// //         // Clean up the WebSocket connection when the component unmounts
// //         return () => {
// //             websocket.close();
// //         };
// //     });

// //     useEffect(() => {
// //         console.log("printing messages list")
// //         console.log(messages)
// //     },[messages])

// //     const submitQuery = (e) => {
// //         e.preventDefault();
// //         if (query.trim() !== '') {
// //             console.log('User Query:', query);
// //             setShowHeader(false);
// //             if (ws && ws.readyState === WebSocket.OPEN) {   // sending query
// //                 ws.send(query);
// //             }
// //         }
// //         setQuery(''); // Clear the input after submitting
// //     };
    
// //     return (
// //         <div className="query-box">
// //             <img
// //                 src= {newsIcon}
// //                 alt="newsIcon"
// //                 className="news-icon"
// //             />
// //             <form onSubmit={submitQuery} className="query-form">
// //                 <input
// //                     type="text"
// //                     value={query}
// //                     onChange={(e) => setQuery(e.target.value)}
// //                     placeholder="Message News Chatbot..."
// //                     className="query-input"
// //                 />
// //                 <img 
// //                     type="submit" 
// //                     src= {submitIcon}
// //                     alt="submit button"
// //                     className="submit-icon"
// //                 />
// //             </form>
// //         </div>
// //     );
// // };

// // export default QueryBox;

// import React, { useState, useEffect } from 'react';
// import './css/ChatLayout.css';
// import newsIcon from '../assets/news-icon.svg';
// import submitIcon from '../assets/upload-icon.svg';
// import { useSelector } from 'react-redux';
// import ApiManager from '../ApiManager/ApiManager';

// const QueryBox = ({ setShowHeader }) => {
//     const selectedChannel = useSelector((state) => state.selectedChannel.channelId);
//     const selectedChat = useSelector((state) => state.selectedChat.chatId);
//     const [query, setQuery] = useState('');
//     const [messages, setMessages] = useState([]);
//     const [ws, setWs] = useState(null);

//     useEffect(() => {
//         // Initialize the WebSocket connection when the component mounts
//         const websocket = ApiManager.getQueryWebSocket(selectedChannel, selectedChat);
//         setWs(websocket)

//         websocket.onopen = () => {
//             console.log("WebSocket connection opened");
//         };

//         websocket.onmessage = (event) => {
//             const data = event.data;
//             try {
//                 // Check if the message is JSON (e.g., metadata)
//                 const json = JSON.parse(data);
//                 if (json.status === "success") {
//                     console.log("Metadata received:", json.metadata);
//                 }
//             } catch (e) {
//                 console.log("Response: " + data);
//                 // Otherwise, it's a streaming response (plain text)
//                 setMessages((prevMessages) => [...prevMessages, data]);
//             }
//         };

//         websocket.onclose = () => {
//             console.log("WebSocket connection closed");
//         };

//         websocket.onerror = (error) => {
//             console.error("WebSocket error:", error);
//         };

//         setWs(websocket);

//         // Clean up the WebSocket connection when the component unmounts
//         return () => {
//             if (websocket && websocket.readyState === WebSocket.OPEN) {
//                 websocket.close();  // Safely close the WebSocket connection if it's open
//             }
//         };
//     }, [selectedChannel, selectedChat]); // Add dependencies for selectedChannel and selectedChat

//     useEffect(() => {
//         console.log("printing messages list");
//         console.log(messages);
//     }, [messages]);

//     const submitQuery = (e) => {
//         e.preventDefault();
//         if (query.trim() !== '') {
//             console.log('User Query:', query);
//             setShowHeader(false);
//             console.log("WebSocket state before sending query:", ws?.readyState); // Log the state
//             if (ws && ws.readyState === WebSocket.OPEN) {
//                 console.log("In sending query");
//                 ws.send(query);
//             } else {
//                 console.log("WebSocket is not open:", ws); // Log ws state if not open
//             }
//         }
//         setQuery(''); // Clear the input after submitting
//     };

//     return (
//         <div className="query-box">
//             <img
//                 src={newsIcon}
//                 alt="newsIcon"
//                 className="news-icon"
//             />
//             <form onSubmit={submitQuery} className="query-form">
//                 <input
//                     type="text"
//                     value={query}
//                     onChange={(e) => setQuery(e.target.value)}
//                     placeholder="Message News Chatbot..."
//                     className="query-input"
//                 />
//                 <button type="submit" className="submit-button">
//                     <img
//                         src={submitIcon}
//                         alt="submit button"
//                         className="submit-icon"
//                     />
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default QueryBox;

import React, { useState, useEffect } from 'react';
import './css/ChatLayout.css';
import newsIcon from '../assets/news-icon.svg';
import submitIcon from '../assets/upload-icon.svg';
import { useSelector, useDispatch } from 'react-redux';
import { addNewMessageToConversation, addCharacterToMessage } from '../reducer/currentChatConversationSlice';
import ApiManager from '../ApiManager/ApiManager';

const QueryBox = ({ setShowHeader }) => {
    const selectedChannel = useSelector((state) => state.selectedChannel.channelId);
    const selectedChat = useSelector((state) => state.selectedChat.chatId);
    const dispatch = useDispatch();
    const [query, setQuery] = useState('');
    const [messages, setMessages] = useState('');
    const [metadata, setMetadata] = useState([]);
    const [ws, setWs] = useState(null);
    const maxId = 1;

    // useEffect(() => {
    //     const websocket = ApiManager.getQueryWebSocket(selectedChannel, selectedChat);
    //     setWs(websocket);

    //     websocket.onopen = () => {
    //         console.log("WebSocket connection opened");
    //     };

    //     websocket.onmessage = (event) => {
    //         const data = event.data;
    //         try {
    //             const json = JSON.parse(data);
    //             if (json.status === "success") {
    //                 console.log("Metadata received:", json.metadata);
    //                 setMetadata(json.metadata);  // Store metadata
    //             }
    //         } catch (e) {
    //             // Handle the streaming response
    //             console.log("Received character response: " + data);
    //             typeMessage(data);  // Call function to type message character by character
    //         }
    //     };

    //     websocket.onclose = () => {
    //         console.log("WebSocket connection closed");
    //     };

    //     websocket.onerror = (error) => {
    //         console.error("WebSocket error:", error);
    //     };

    //     return () => {
    //         if (websocket && websocket.readyState === WebSocket.OPEN) {
    //             websocket.close();
    //         }
    //     };
    // }, [selectedChannel, selectedChat]);

    const typeMessage = (char) => {
        if(char === '[End of Response]'){
            return;
        }
        console.log("char: " + char);
        dispatch(addCharacterToMessage(char))
    };

    const submitQuery = (e) => {
        e.preventDefault();
        if (query.trim() !== '') {
            console.log('User Query:', query);
            dispatch(addNewMessageToConversation({
                "msgType": 1,
                "msgText": query
              }));
            setShowHeader(false);
            ////////////////
            // Establish a new WebSocket connection for the query
            const websocket = ApiManager.getQueryWebSocket(selectedChannel, selectedChat);

            websocket.onopen = () => {
                console.log("WebSocket connection opened");
                websocket.send(query); // Send the query when the WebSocket is open
            };

            dispatch(addNewMessageToConversation({      
                "msgType": 2,
                "msgText": ''
              }));

            websocket.onmessage = (event) => {
                const data = event.data;
                try {
                    const json = JSON.parse(data);
                    if (json.status === "success") {
                        console.log("Metadata received:", json.metadata);
                        setMetadata(json.metadata);  // Store metadata
                    }
                } catch (e) {
                    // console.log("Received character response: " + data);
                    typeMessage(data);  // Call function to type message character by character
                }
            };

            websocket.onclose = () => {
                console.log("WebSocket connection closed");
            };

            websocket.onerror = (error) => {
                console.error("WebSocket error:", error);
            };

            setWs(websocket); // Set the WebSocket instance

            setQuery(''); // Clear the input after submitting

            // Clean up the WebSocket connection when the component unmounts or new query is sent
            return () => {
                if (websocket && websocket.readyState === WebSocket.OPEN) {
                    websocket.close();
                }
            };
        }
    };


    return (
        <div className="query-box">
            <img src={newsIcon} alt="newsIcon" className="news-icon" />
            <form onSubmit={submitQuery} className="query-form">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Message News Chatbot..."
                    className="query-input"
                />
                <button type="submit" className="submit-button">
                    <img src={submitIcon} alt="submit button" className="submit-icon" />
                </button>
            </form>
            {/*<div className="metadata">
                {/* Display the metadata here 
                {metadata.length > 0 && <div>{JSON.stringify(metadata)}</div>
            </div> */}
            <div className="message-display">
                {/* Display the messages here */}
                {messages}
            </div>
        </div>
    );
};

export default QueryBox;

