import React from 'react';
import ChatSidebar from './ChatSidebar';
import './css/SidebarContainer.css';
import ChannelSidebar from './ChannelSidebar';

const SidebarContainer = () => {
  return (
    <div className='sidebar-container'>
      <ChannelSidebar/>
      <ChatSidebar/>
    </div>
  );
};

export default SidebarContainer;
