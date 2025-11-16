import React from 'react';
import './App.css';
import Header from './components/Header';
import SidebarContainer from './components/SidebarContainer';
import ChatLayout from './components/ChatLayout';

const App = () => {
  return (
    <div className="app-container">
      <Header />
      <div className="app-layout">
        <SidebarContainer/>
        <ChatLayout/>
      </div>
    </div>
  );
};

export default App;
