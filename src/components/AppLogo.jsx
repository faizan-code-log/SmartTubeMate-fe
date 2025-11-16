import React from 'react';
import { Youtube, Sparkles, Brain } from 'lucide-react';
import './css/AppLogo.css';

const AppLogo = ({ size = 'medium', showText = true, variant = 'default' }) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'logo-small';
      case 'large':
        return 'logo-large';
      default:
        return 'logo-medium';
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'minimal':
        return 'logo-minimal';
      case 'gradient':
        return 'logo-gradient';
      default:
        return 'logo-default';
    }
  };

  return (
    <div className={`app-logo ${getSizeClasses()} ${getVariantClasses()}`}>
      <div className="logo-icon">
        <div className="logo-background">
          <Youtube size={24} className="youtube-icon" />
        </div>
        <div className="logo-accent">
          <Brain size={12} className="brain-icon" />
        </div>
        <div className="logo-sparkle">
          <Sparkles size={8} className="sparkle-icon" />
        </div>
      </div>
      {showText && (
        <div className="logo-text">
          <span className="logo-title">SmartTube</span>
          <span className="logo-subtitle">Mate</span>
        </div>
      )}
    </div>
  );
};

export default AppLogo;
