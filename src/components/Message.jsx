import React from "react";
import ReactMarkdown from 'react-markdown';
import { Sparkles } from 'lucide-react';
import './css/ConversationBox.css'

const Message = ({msgText, msgType}) => {

    const print = () => {
        console.log("printing..........");
        console.log({msgText});
    }

    const isAI = msgType === 2; // AI messages are type 2 (left side)

    return(
        <div className={`message ${msgType === 1 ? 'right' : 'left'}`} onClick={print}>
            {isAI && (
                <div className="ai-message-icon">
                    <Sparkles size={20} />
                </div>
            )}
            <div className='message-box'>
                <ReactMarkdown>{String(msgText)}</ReactMarkdown>
            </div>
        </div>
    )
}

export default Message;