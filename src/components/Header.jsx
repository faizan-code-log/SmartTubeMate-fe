import React from 'react';
import AccountPicBox from './AccountPicBox';
import './css/Header.css';

const Header = () => {
  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <div className="header-logo">
            <div className="simple-logo">
              <div className="logo-design">
                <div className="logo-circle"></div>
                <div className="logo-play"></div>
              </div>
            </div>
          </div>
          <div className="header-tagline">
            <h1 className="app-title">SmartTubeMate</h1>
            <p className="app-subtitle">AI-Powered YouTube Content Assistant</p>
          </div>
        </div>
        <div className="header-right">
          <AccountPicBox />
        </div>
      </div>
    </header>
  );
};

export default Header;