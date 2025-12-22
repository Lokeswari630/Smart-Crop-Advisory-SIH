import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Home, Users, TrendingUp, User, Calendar } from "lucide-react";
import "./BottomNavigator.css";

// Preserve original API and class names
export function BottomNavigation({ activeTab, onTabChange }) {
  const navigate = useNavigate();
  const location = useLocation();

  // If activeTab prop not provided, infer from current route
  const derivedActive = (() => {
    const path = location.pathname;
    if (path.startsWith("/officer/dashboard") || path === "/officer") return "dashboard";
    if (path.startsWith("/officer/farmers")) return "farmers";
    if (path.startsWith("/officer/schedule-visit")) return "schedule-visit";
    if (path.startsWith("/officer/analytics")) return "analytics";
    if (path.startsWith("/officer/profile")) return "profile";
    return "dashboard";
  })();

  const currentActive = activeTab || derivedActive;

  const navItems = [
    { id: "dashboard", icon: Home, label: "Dashboard", path: "/officer/dashboard" },
    { id: "farmers", icon: Users, label: "Farmers", path: "/officer/farmers" },
    { id: "schedule-visit", icon: Calendar, label: "Schedule", path: "/officer/schedule-visit" },
    { id: "analytics", icon: TrendingUp, label: "Analytics", path: "/officer/analytics" },
    { id: "profile", icon: User, label: "Profile", path: "/officer/profile" }
  ];

  const handleClick = (itemId, path) => {
    if (onTabChange) onTabChange(itemId);
    if (path) navigate(path);
  };

  return (
    <div className="bottom-navigation">
      <div className="bottom-navigation-container">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentActive === item.id;
          return (
            <button
              key={item.id}
              className={`bottom-nav-item ${isActive ? 'bottom-nav-item-active' : ''}`}
              onClick={() => handleClick(item.id, item.path)}
            >
              <Icon className={`bottom-nav-icon ${isActive ? 'bottom-nav-icon-active' : ''}`} />
              <span className="bottom-nav-label">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default BottomNavigation;