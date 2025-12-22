import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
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

// Protected route component
const ProtectedRoute = ({ children, isAuthenticated, requiredRole }) => {
  if (!isAuthenticated || !requiredRole) {
    return <Navigate to="/role" replace />;
  }
  return children;
};

// Main App component (wrapped in Router)
const App = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (!raw) return;

      const parsed = JSON.parse(raw);
      if (parsed?.isAuthenticated) {
        setIsAuthenticated(true);
      }
      if (parsed?.role) {
        setSelectedRole(parsed.role);
      }
    } catch (e) {
      // Ignore malformed localStorage values
    }
  }, []);

  // Handle role selection
  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    // Navigate to auth page after a short delay to ensure state updates
    setTimeout(() => {
      navigate('/auth');
    }, 100);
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
      buyer: "/market",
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
    navigate('/role', { replace: true });
  };

  return (
    <Routes>
      {/* Root route redirects to role selection */}
      <Route path="/" element={<Navigate to="/role" replace />} />
      
      {/* Role selection page */}
      <Route 
        path="/role" 
        element={
          isAuthenticated ? (
            selectedRole === 'farmer' ? (
              <Navigate to="/farmer/dashboard" replace />
            ) : (
              <Navigate to="/officer/dashboard" replace />
            )
          ) : (
            <RoleSelection onRoleSelect={handleRoleSelect} />
          )
        } 
      />
      
      {/* Authentication page */}
      <Route 
        path="/auth" 
        element={
          selectedRole ? (
            isAuthenticated ? (
              selectedRole === 'farmer' ? (
                <Navigate to="/farmer/dashboard" replace />
              ) : (
                <Navigate to="/officer/dashboard" replace />
              )
            ) : (
              <AuthForm 
                role={selectedRole} 
                onAuthComplete={handleAuthSuccess} 
              />
            )
          ) : (
            <Navigate to="/role" replace />
          )
        } 
      />
      
      {/* Farmer dashboard (standalone to avoid rendering FarmerLayout sidebar/topnav on dashboard) */}
      <Route
        path="/farmer/dashboard"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="farmer">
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
          <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="farmer">
            <CropAdvisory userLocation="Punjab, India" />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/ai-suggestions"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="farmer">
            <AISuggestions userLocation="Punjab, India" />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/soil-testing"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="farmer">
            <SoilTesting userLocation="Punjab, India" />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/disease-detection"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="farmer">
            <DiseaseDetection userLocation="Punjab, India" />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/growth-schedule"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="farmer">
            <GrowthSchedule userLocation="Punjab, India" />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/govt-schemes"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="farmer">
            <FarmerGovernmentSchemes />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/voice-assist"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="farmer">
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
          <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="farmer">
            <FarmerMarket />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/notifications"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="farmer">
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
          <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="farmer">
            <FarmerProfile onLogout={handleLogout} />
          </ProtectedRoute>
        }
      />

      {/* Officer routes */}
      <Route 
        path="/officer" 
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated} requiredRole="officer">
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