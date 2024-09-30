import React from 'react';
import bin from '../assets/bin.svg';
import './css/HistoryChatBox.css'

const HistoryChatBox = ({text}) => {
  return (
    <div className="history-chat-box">
        <section className='history-text'>{text}...</section>
        <img
            src= {bin}
            alt="bin"
            className="bin-image"
        />
    </div>
  );
};

export default HistoryChatBox;
