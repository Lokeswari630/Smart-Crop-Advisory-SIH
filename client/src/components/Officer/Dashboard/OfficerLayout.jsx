import React, { useState, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { MobileHeader } from "./OfficerMobileHeader.jsx";
import { BottomNavigation } from "./BottomNavigator.jsx";

export default function OfficerLayout({ userData, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation().pathname;
  const [userName, setUserName] = useState("Officer");

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.name) setUserName(parsed.name);
      }
    } catch (e) {
      console.error('Failed to load user from localStorage', e);
    }
  }, []);

  return (
    <section className="officer-dashboard">
      {location !== "/notifications" && (
        <MobileHeader
          title="Officer Dashboard"
          userName={userName}
          notificationCount={3}
          onNotificationClick={() => navigate("notifications")}
          onProfileClick={() => navigate("profile")}
          onLogout={onLogout || (() => {})}
          onBack={() => navigate(-1)}
          onVoiceAssistant={() => navigate("voice-assist")}
          showBackButton={false}
        />
      )}

      <main className="dashboard-content">
        <Outlet />
      </main>

      {location !== "/notifications" && <BottomNavigation />}
    </section>
  );
}

