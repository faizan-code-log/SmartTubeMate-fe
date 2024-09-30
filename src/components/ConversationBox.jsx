import React from "react";
import './css/ConversationBox.css'

const ConversationBox = () => {
    return(
        <div className="conversation-box">
            <div class="message left">
                <div class="message-box">Check Media Queries: Ensure that any media queries aren’t altering the layout in a way that causes the overlap.
                    Inspect the Elements: Use browser developer tools to inspect the header and sidebar elements. Look at their computed styles, positioning, and any margin or padding that might affect the layout.
                </div>
            </div>
            <div class="message right">
                <div class="message-box">I'm good, thank you!</div>
            </div>
            <div class="message left">
                <div class="message-box">That's great to hear!</div>
            </div>
            <div class="message right">
                <div class="message-box">What about you?</div>
            </div>
        </div>
    );
};

export default ConversationBox;