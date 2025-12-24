import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useParams } from "react-router-dom";
import FarmerDashboard from "./components/Farmer/Dashboard/FarmerDashboard";
import CropAdvisory from "./components/Farmer/CropAdvisory/CropAdvisory";
import AISuggestions from "./components/Farmer/CropAdvisory/AISuggestions";
import SoilTesting from "./components/Farmer/CropAdvisory/SoilTesting";
import DiseaseDetection from "./components/Farmer/CropAdvisory/DiseaseDetection";
import GrowthSchedule from "./components/Farmer/CropAdvisory/GrowthSchedule";
import FarmerGovernmentSchemes from "./components/Farmer/govtschemes/GovernmentSchemes";
import { VoiceAssistant } from "./components/Farmer/Dashboard/VoiceAssistant";
import FarmerMarket from "./components/Farmer/MarketSales/Market";
import FarmerNotificationPanel from "./components/Farmer/Dashboard/Notifications";
import FarmerProfile from "./components/Farmer/Dashboard/Profile";
import AuthForm from "./components/Authentication/auth";
import RoleSelection from "./components/Authentication/Role";
import OfficerDashboard from "./components/Officer/Dashboard/OfficerDashboard";
import OfficerLayout from "./components/Officer/Dashboard/OfficerLayout";
import OfficerMarket from "./components/Officer/Market-Sales/Market";
import OfficerSchedule from "./components/Officer/Schedules/Schedules";
import OfficerGovernmentSchemes from "./components/Farmer/govtschemes/GovernmentSchemes";
import { NotificationPanel as OfficerNotificationPanel } from "./components/Officer/Dashboard/Notification";
import OfficerAnalytics from "./components/Officer/Analytics/Analytics";
import OfficerProfilePanel from "./components/Officer/Dashboard/Profile";
import BuyerDashboard from "./components/Buyer/Dashboard/BuyerDashboard";
import BuyerProfile from "./components/Buyer/Dashboard/BuyerProfile";

// Protected route component
const ProtectedRoute = ({ children, isAuthenticated, userRole, requiredRole }) => {
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to="/" replace />;
  }
  return children;
};

const CropAdvisoryWrapper = () => {
  const [userLocation, setUserLocation] = useState("Fetching location...");
  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const parsed = JSON.parse(raw);
        setUserLocation(parsed.location || "Unknown");
      }
    } catch (e) {
      console.error('Failed to load user location', e);
    }
  }, []);
  return <CropAdvisory userLocation={userLocation} />;
};

const AISuggestionsWrapper = () => {
  const [userLocation, setUserLocation] = useState("Fetching location...");
  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const parsed = JSON.parse(raw);
        setUserLocation(parsed.location || "Unknown");
      }
    } catch (e) {
      console.error('Failed to load user location', e);
    }
  }, []);
  return <AISuggestions userLocation={userLocation} />;
};

const SoilTestingWrapper = () => {
  const [userLocation, setUserLocation] = useState("Fetching location...");
  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const parsed = JSON.parse(raw);
        setUserLocation(parsed.location || "Unknown");
      }
    } catch (e) {
      console.error('Failed to load user location', e);
    }
  }, []);
  return <SoilTesting userLocation={userLocation} />;
};

const DiseaseDetectionWrapper = () => {
  const [userLocation, setUserLocation] = useState("Fetching location...");
  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const parsed = JSON.parse(raw);
        setUserLocation(parsed.location || "Unknown");
      }
    } catch (e) {
      console.error('Failed to load user location', e);
    }
  }, []);
  return <DiseaseDetection userLocation={userLocation} />;
};

const GrowthScheduleWrapper = () => {
  const [userLocation, setUserLocation] = useState("Fetching location...");
  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const parsed = JSON.parse(raw);
        setUserLocation(parsed.location || "Unknown");
      }
    } catch (e) {
      console.error('Failed to load user location', e);
    }
  }, []);
  return <GrowthSchedule userLocation={userLocation} />;
};

const BuyerDashboardWrapper = ({ onLogout }) => {
  const [userData, setUserData] = useState({ name: "Buyer" });

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const parsed = JSON.parse(raw);
        setUserData(parsed);
      }
    } catch (e) {
      console.error('Failed to load user from localStorage', e);
    }
  }, []);

  return <BuyerDashboard userData={userData} onLogout={onLogout} />;
};

const BuyerProfileWrapper = ({ onLogout }) => {
  const [userData, setUserData] = useState({ name: "Buyer" });

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const parsed = JSON.parse(raw);
        setUserData(parsed);
      }
    } catch (e) {
      console.error('Failed to load user from localStorage', e);
    }
  }, []);

  return <BuyerProfile userData={userData} onLogout={onLogout} />;
};

// Main App component (wrapped in Router)
const App = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Handle role selection
  const handleRoleSelect = (role) => {
    setSelectedRole(role);

    navigate(`/auth/${role}`);
  };

  // Handle successful authentication
  const handleAuthSuccess = (payload) => {
    console.log('Auth success:', payload);
    setIsAuthenticated(true);

    // Store the user role in state if it's not already set
    if (payload?.role && !selectedRole) {
      setSelectedRole(payload.role);
    }
    
    // Navigate to the appropriate dashboard based on role
    const routeMap = {
      farmer: "/farmer/dashboard",
      officer: "/officer/dashboard",
      buyer: "/buyer/dashboard",
    };
    
    const roleToUse = payload?.role || selectedRole || 'farmer';
    const targetRoute = routeMap[roleToUse] || "/";
    
    console.log('Navigating to:', targetRoute);
    navigate(targetRoute, { replace: true });
  };

  // Handle logout
  const handleLogout = () => {
    setSelectedRole(null);
    setIsAuthenticated(false);

    try {
      localStorage.removeItem('user');
    } catch (e) {
      // ignore
    }
    navigate('/', { replace: true });
  };

  const AuthRoute = () => {
    const { role } = useParams();
    const roleToUse = role || selectedRole;

    if (!roleToUse) {
      return <Navigate to="/" replace />;
    }

    return <AuthForm role={roleToUse} onAuthComplete={handleAuthSuccess} />;
  };

  return (
    <Routes>
      <Route path="/" element={<RoleSelection onRoleSelect={handleRoleSelect} />} />

      <Route path="/auth" element={<Navigate to="/" replace />} />
      <Route path="/auth/:role" element={<AuthRoute />} />

      <Route
        path="/buyer/dashboard"
        element={
          <ProtectedRoute
            isAuthenticated={isAuthenticated}
            userRole={selectedRole}
            requiredRole="buyer"
          >
            <BuyerDashboardWrapper onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/buyer"
        element={
          <ProtectedRoute
            isAuthenticated={isAuthenticated}
            userRole={selectedRole}
            requiredRole="buyer"
          >
            <Navigate to="/buyer/dashboard" replace />
          </ProtectedRoute>
        }
      />

      <Route
        path="/buyer/browse"
        element={
          <ProtectedRoute
            isAuthenticated={isAuthenticated}
            userRole={selectedRole}
            requiredRole="buyer"
          >
            <BuyerDashboardWrapper onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/buyer/orders"
        element={
          <ProtectedRoute
            isAuthenticated={isAuthenticated}
            userRole={selectedRole}
            requiredRole="buyer"
          >
            <BuyerDashboardWrapper onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/buyer/profile"
        element={
          <ProtectedRoute
            isAuthenticated={isAuthenticated}
            userRole={selectedRole}
            requiredRole="buyer"
          >
            <BuyerProfileWrapper onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />
      
      {/* Farmer dashboard (standalone to avoid rendering FarmerLayout sidebar/topnav on dashboard) */}
      <Route
        path="/farmer/dashboard"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={selectedRole} requiredRole="farmer">
            <FarmerDashboard onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer"
        element={<Navigate to="/farmer/dashboard" replace />}
      />

      <Route
        path="/farmer/crop-advisory"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={selectedRole} requiredRole="farmer">
            <CropAdvisoryWrapper />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/ai-suggestions"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={selectedRole} requiredRole="farmer">
            <AISuggestionsWrapper />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/soil-testing"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={selectedRole} requiredRole="farmer">
            <SoilTestingWrapper />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/disease-detection"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={selectedRole} requiredRole="farmer">
            <DiseaseDetectionWrapper />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/growth-schedule"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={selectedRole} requiredRole="farmer">
            <GrowthScheduleWrapper />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/govt-schemes"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={selectedRole} requiredRole="farmer">
            <FarmerGovernmentSchemes />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/voice-assist"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={selectedRole} requiredRole="farmer">
            <VoiceAssistant
              isOpen={true}
              onClose={() => window.history.back()}
              userRole="farmer"
            />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/market"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={selectedRole} requiredRole="farmer">
            <FarmerMarket />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/notifications"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={selectedRole} requiredRole="farmer">
            <FarmerNotificationPanel
              isOpen={true}
              onClose={() => window.history.back()}
              userRole="farmer"
            />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/profile"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={selectedRole} requiredRole="farmer">
            <FarmerProfile onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />

      {/* Officer routes */}
      <Route 
        path="/officer" 
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} userRole={selectedRole} requiredRole="officer">
            <OfficerLayout userData={{ name: "Officer" }} onLogout={handleLogout} />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<OfficerDashboard />} />
        <Route path="farmers" element={<OfficerMarket />} />
        <Route path="schedule-visit" element={<OfficerSchedule />} />
        <Route path="analytics" element={<OfficerAnalytics />} />
        <Route
          path="voice-assist"
          element={
            <VoiceAssistant
              isOpen={true}
              onClose={() => window.history.back()}
              userRole="officer"
            />
          }
        />
        <Route 
          path="profile" 
          element={
            <OfficerProfilePanel 
              isOpen={true} 
              userData={{ name: "Officer", mobile: "", email: "", location: "" }} 
              onClose={() => window.history.back()} 
              onUpdateProfile={() => {}} 
              onLogout={handleLogout} 
            />
          } 
        />
        <Route path="govt-schemes" element={<OfficerGovernmentSchemes userRole="officer" />} />
        <Route
          path="notifications"
          element={
            <OfficerNotificationPanel
              isOpen={true}
              onClose={() => window.history.back()}
              userRole="officer"
            />
          }
        />
      </Route>
      
      {/* 404 - Not Found */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

// Wrap the App with Router
const AppWrapper = () => (
  <Router>
    <App />
  </Router>
);

export default AppWrapper;