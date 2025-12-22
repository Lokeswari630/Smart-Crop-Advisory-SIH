import React, { useState } from 'react';
import { Bell, User, ArrowLeft, Mic } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './MobileHeader.css';

const MobileHeader = ({
  title,
  userName,
  notificationCount = 0,
  onNotificationClick,
  onProfileClick,
  onLogout,
  onBack,
  onVoiceAssistant,
  showBackButton = false
}) => {
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <div className="mobile-header">
      <div className="mobile-header-container">

        {/* Left side */}
        <div className="mobile-header-left">
          {showBackButton && onBack && (
            <button
              className="mobile-header-back-btn"
              onClick={onBack}
            >
              <ArrowLeft className="icon" />
            </button>
          )}
          <div className="mobile-header-titles">
            <h1 className="mobile-header-title">{title}</h1>
            <p className="mobile-header-subtitle">Welcome, {userName}</p>
          </div>
        </div>

        {/* Right side */}
        <div className="mobile-header-right">
          {/* Voice Assistant */}
          {onVoiceAssistant && (
            <button
              className="mobile-header-icon-btn"
              onClick={() => (typeof onVoiceAssistant === 'function' ? onVoiceAssistant() : navigate('/farmer/voice-assist'))}
            >
              <Mic className="icon" />
            </button>
          )}

          {/* Notifications */}
          <button
            className="mobile-header-icon-btn mobile-header-notification-btn"
            onClick={() => (typeof onNotificationClick === 'function' ? onNotificationClick() : navigate('/farmer/notifications'))}
          >
            <Bell className="icon" />
            {notificationCount > 0 && (
              <span className="mobile-header-badge">
                {notificationCount > 9 ? "9+" : notificationCount}
              </span>
            )}
          </button>

          {/* Profile Dropdown */}
          <div className="mobile-header-profile-menu">
            <button
              className="mobile-header-icon-btn"
              onClick={() => setIsProfileOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={isProfileOpen}
              type="button"
            >
              <User className="icon" />
            </button>
            {isProfileOpen && (
              <div className="mobile-header-dropdown">
                <div
                  className="mobile-header-dropdown-item"
                  onClick={() => {
                    if (typeof onProfileClick === 'function') onProfileClick();
                    else navigate('/farmer/profile');
                    setIsProfileOpen(false);
                  }}
                >
                  <User className="dropdown-icon" />
                  <span>My Profile</span>
                </div>
                <div
                  className="mobile-header-dropdown-item mobile-header-logout"
                  onClick={() => {
                    setIsProfileOpen(false);
                    if (typeof onLogout === 'function') onLogout();
                  }}
                >
                  <span>Logout</span>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {isProfileOpen && (
        <div
          className="mobile-header-overlay"
          onClick={() => setIsProfileOpen(false)}
        />
      )}
    </div>
  );
};

export default MobileHeader;