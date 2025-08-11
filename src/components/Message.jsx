import React from "react";
import './css/ConversationBox.css'

const Message = ({msgText, msgType}) => {

    const print = () => {
        console.log("printing..........");
        console.log({msgText});
    }

    return(
        <div className={`message ${msgType === 1 ? 'right' : 'left'}`} onClick={print}>
            <div className='message-box'>
                {String(msgText).includes('\n') ?
                    (String(msgText).split('\n').map((line, index) => (
                        <div key={index}>{line}</div>))
                    )
                    : (
                        <div>{msgText}</div>
                    )
                }
            </div>
        </div>
    )
}

export default Message;