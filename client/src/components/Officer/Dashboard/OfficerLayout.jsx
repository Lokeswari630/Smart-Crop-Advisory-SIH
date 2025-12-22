import React from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { MobileHeader } from "./OfficerMobileHeader.jsx";
import { BottomNavigation } from "./BottomNavigator.jsx";

export default function OfficerLayout({ userData, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation().pathname;

  return (
    <section className="officer-dashboard">
      {location !== "/notifications" && (
        <MobileHeader
          title="Officer Dashboard"
          userName={userData?.name || "Officer"}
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

