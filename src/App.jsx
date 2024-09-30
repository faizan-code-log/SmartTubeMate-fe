import React from 'react';
import './App.css';
import SidebarContainer from './components/SidebarContainer';
import ChatLayout from './components/ChatLayout';

const App = () => {
  return (
    <div className="app-container">
      <div className="app-layout">
        <SidebarContainer/>
        <ChatLayout/>
      </div>
    </div>
  );
};

export default App;
