import React from "react";
import { Bell, User, ArrowLeft, Mic } from "lucide-react";

import "./BuyerMobileHeader.css";

import { Button } from "../../../ui/button";
import { Badge } from "../../../ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "../../../ui/dropdown-menu";

export default function BuyerMobileHeader({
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
  return (
    <div className="buyer-header">
      <div className="buyer-header-inner">
        
        {/* LEFT SIDE */}
        <div className="buyer-header-left">
          {showBackButton && onBack && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="header-icon-btn back-btn"
            >
              <ArrowLeft size={20} />
            </Button>
          )}

          <div>
            <h1 className="buyer-header-title">{title}</h1>
            <p className="buyer-header-subtitle">
              Welcome, {userName}
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="buyer-header-right">
          
          {/* Voice Assistant */}
          {onVoiceAssistant && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onVoiceAssistant}
              className="header-icon-btn"
            >
              <Mic size={20} />
            </Button>
          )}

          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onNotificationClick}
            className="header-icon-btn notification-btn"
          >
            <Bell size={20} />
            {notificationCount > 0 && (
              <Badge className="notification-badge">
                {notificationCount > 9 ? "9+" : notificationCount}
              </Badge>
            )}
          </Button>

          {/* Profile Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="header-icon-btn"
              >
                <User size={20} />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="profile-menu">
              <DropdownMenuItem onClick={onProfileClick}>
                <User size={16} className="menu-icon" />
                My Profile
              </DropdownMenuItem>

              <DropdownMenuItem
                onClick={onLogout}
                className="logout-item"
              >
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

        </div>
      </div>
    </div>
  );
}