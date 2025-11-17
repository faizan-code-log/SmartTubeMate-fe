const ENDPOINTS = {
    ADD_CHANNEL: (channelUrl) => `add_channel?channel_url=${channelUrl}`,
    GET_CHANNELS_LIST: () => 'load_channels',
    UPDATE_CHANNEL: (channelId) => `channels/${channelId}/update_channel`,
    GET_JOB_STATUS: (jobId) => `jobs/${jobId}/status`,
    LOAD_A_CHANNEL: (channelId) => `load_channel?channel_id=${channelId}`,
    GET_CHANNEL_CHATS: (channelId) => `channels/${channelId}/chats`,
    ADD_NEW_CHAT: (channelId) => `channels/${channelId}/add_chat`,
    GET_CONVERSATION: (channelId, chatId) => `channel/${channelId}/chat/${chatId}`,
    STREAM_CHAT_RESPONSE: (channelId, chatId) => `chat/${channelId}/${chatId}/stream`,
};

export default ENDPOINTS;

// app = FastAPI()

// YOUTUBE_CHANNEL_LINK = "https://www.youtube.com/c/BBCNews/videos"
// chatbot: Chatbot = None


// @app.get("/")
// async def root():
//     return {"message": "API is running"}


// @app.get("channels/{channel_id}/update_channel")
// async def update_channel(channel_id: int):
//     try:
//         status = pipeline(channel_id)
//         if status is None:
//             return JSONResponse(
//                 content={
//                     "status": "Success",
//                     "message": "Channel is already updated",
//                 },
//                 status_code=200,
//             )
//         if status:
//             return JSONResponse(
//                 content={
//                     "status": "Success",
//                     "message": "Channel updated successfully",
//                 },
//                 status_code=200,
//             )
//         else:
//             raise HTTPException(status_code=500, detail="Failed to update the channel")
//     except Exception as e:
//         raise HTTPException(status_code=500, detail="Internal Server Error")


// @app.post("/load_channel")
// async def loadChannel(channel_id: int):
//     try:
//         global chatbot
//         chatbot = Chatbot(channel_id)
//         return JSONResponse(content={"status": "success"}, status_code=200)
//     except Exception as e:
//         print(e)
//         return HTTPException(detail=f"error: {str(e)}", status_code=500)


// @app.post("/channels/{channel_id}/chats/{chat_id}/query")
// async def chat(query: str, channel_id: int, chat_id: int):
//     try:
//         add_message_text(channel_id, chat_id, query, 1)
//         answer = chatbot.chat(input_query=query)
//         add_message_text(channel_id, chat_id, answer, 2)
//         return JSONResponse(content={"response": answer}, status_code=200)
//     except Exception as e:
//         print(e)
//         return HTTPException(detail=f"error: {str(e)}", status_code=500)


// @app.post("/add_channel")
// async def addChannel(channel_url: str):
//     try:
//         response = add_channel(channel_url)
//         if type(response) is tuple:
//             if len(response) > 0:
//                 return JSONResponse(
//                     content={
//                         "status": "success",
//                         "message": "Channel added successfully",
//                         "Channel": {
//                             "id": response[0],
//                             "channel_name": response[1],
//                             "channel_url": channel_url,
//                         },
//                     },
//                     status_code=200,
//                 )
//             else:
//                 return JSONResponse(
//                     content={
//                         "status": "success",
//                         "message": "Channel already present",
//                     },
//                     status_code=200,
//                 )
//         else:
//             return JSONResponse(
//                 content={
//                     "status": "error",
//                     "message": "Incorrect channel URL",
//                 },
//                 status_code=404,
//             )

//     except Exception as e:
//         print(e)
//         raise HTTPException(status_code=500, detail="Internal Server Error")


// @app.get("/load_channels")
// async def listChannels():
//     try:
//         channels = get_all_channels()
//         return JSONResponse(
//             content={
//                 "status": "success",
//                 "Channels": channels,
//             },
//             status_code=200,
//         )
//     except Exception as e:
//         print(e)
//         return HTTPException(detail=f"Internal Server Error: {str(e)}", status_code=500)


// @app.get("/channels/{channel_id}/chats")
// async def listChats(channel_id: int):
//     try:
//         chats = get_all_chats(channel_id)
//         return JSONResponse(
//             content={
//                 "status": "success",
//                 "Channels": chats,
//             },
//             status_code=200,
//         )
//     except Exception as e:
//         print(e)
//         return HTTPException(detail=f"Internal Server Error: {str(e)}", status_code=500)
    

// @app.post("/channels/{channel_id}/add_chat")
// async def addChat(channel_id: int):
//     try:
//         response = add_chat(channel_id)
//         if type(response) is tuple:
//             if len(response) > 0:
//                 return JSONResponse(
//                     content={
//                         "status": "success",
//                         "message": "Channel added successfully",
//                         "Channel": {
//                             "id": response[0],
//                             "channel_name": response[1],
//                             "channel_url": channel_url,
//                         },
//                     },
//                     status_code=200,
//                 )
//             else:
//                 return JSONResponse(
//                     content={
//                         "status": "success",
//                         "message": "Channel already present",
//                     },
//                     status_code=200,
//                 )
//         else:
//             return JSONResponse(
//                 content={
//                     "status": "error",
//                     "message": "Incorrect channel URL",
//                 },
//                 status_code=404,
//             )

//     except Exception as e:
//         print(e)
//         raise HTTPException(status_code=500, detail="Internal Server Error")

