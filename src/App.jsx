import React, { useState, useEffect } from 'react';
import './App.css';
import './components/css/Responsive.css';
import Header from './components/Header';
import SidebarContainer from './components/SidebarContainer';
import ChatLayout from './components/ChatLayout';

const App = () => {
  const [isNightMode, setIsNightMode] = useState(() => {
    // Load theme preference from localStorage
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'night';
  });

  useEffect(() => {
    // Save theme preference to localStorage
    localStorage.setItem('theme', isNightMode ? 'night' : 'day');
    // Apply theme class to document root
    if (isNightMode) {
      document.documentElement.classList.add('night-mode');
    } else {
      document.documentElement.classList.remove('night-mode');
    }
  }, [isNightMode]);

  const toggleTheme = () => {
    setIsNightMode(!isNightMode);
  };

  return (
    <div className={`app-container ${isNightMode ? 'night-mode' : ''}`}>
      <Header isNightMode={isNightMode} onToggleTheme={toggleTheme} />
      <div className="app-layout">
        <SidebarContainer/>
        <ChatLayout/>
      </div>
    </div>
  );
};

export default App;
