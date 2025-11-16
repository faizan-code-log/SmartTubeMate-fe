import React from "react";
import ReactMarkdown from 'react-markdown';
import './css/ConversationBox.css'

const Message = ({msgText, msgType}) => {

    const print = () => {
        console.log("printing..........");
        console.log({msgText});
    }

    return(
        <div className={`message ${msgType === 1 ? 'right' : 'left'}`} onClick={print}>
            <div className='message-box'>
                <ReactMarkdown>{String(msgText)}</ReactMarkdown>
            </div>
        </div>
    )
}

export default Message;