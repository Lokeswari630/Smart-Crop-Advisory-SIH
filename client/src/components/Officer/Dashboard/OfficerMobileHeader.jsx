import { useState } from "react";
import { Bell, User, ArrowLeft, Mic, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./OfficerMobileHeader.css";

export function MobileHeader({
  title,
  userName,
  notificationCount = 0,
  onNotificationClick,
  onProfileClick,
  onLogout,
  onBack,
  onVoiceAssistant,
  showBackButton = false
}) {
  const navigate=useNavigate();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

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
            <p className="mobile-header-welcome">Welcome, {userName}</p>
          </div>
        </div>

        {/* Right side */}
        <div className="mobile-header-right">
          {/* Voice Assistant */}
          {onVoiceAssistant && (
            <button
              className="mobile-header-icon-btn"
              onClick={onVoiceAssistant}
            >
              <Mic className="icon" />
            </button>
          )}

          {/* Notifications */}
          <button
            className="mobile-header-icon-btn mobile-header-notification-btn"
            onClick={() => (typeof onNotificationClick === 'function' ? onNotificationClick() : navigate('/notifications'))}
          >
            <Bell className="icon" />
            {notificationCount > 0 && (
              <span className="mobile-header-notification-badge">
                {notificationCount > 9 ? "9+" : notificationCount}
              </span>
            )}
          </button>

          {/* Profile Dropdown */}
          <div className="mobile-header-profile-menu">
            <button
              className="mobile-header-icon-btn"
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            >
              <User className="icon" />
            </button>
            
            {isProfileMenuOpen && (
              <div className="mobile-header-dropdown">
                <div 
                  className="mobile-header-dropdown-item"
                  onClick={() => {
                    if (typeof onProfileClick === 'function') onProfileClick();
                    else navigate('/profile');
                    setIsProfileMenuOpen(false);
                  }}
                >
                  <User className="dropdown-icon" />
                  <span>My Profile</span>
                </div>
                <div 
                  className="mobile-header-dropdown-item mobile-header-logout"
                  onClick={() => {
                    onLogout();
                    setIsProfileMenuOpen(false);
                  }}
                >
                  <LogOut className="dropdown-icon" />
                  <span>Logout</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Overlay when dropdown is open */}
      {isProfileMenuOpen && (
        <div 
          className="mobile-header-overlay"
          onClick={() => setIsProfileMenuOpen(false)}
        />
      )}
    </div>
  );
}