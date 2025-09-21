import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import FarmerDashboard from "./components/Farmer/Dashboard/FarmerDashboard";
import CropAdvisory from "./components/Farmer/CropAdvisory/CropAdvisory";
import AISuggestions from "./components/Farmer/CropAdvisory/AISuggestions";
import SoilTesting from "./components/Farmer/CropAdvisory/SoilTesting";
import DiseaseDetection from "./components/Farmer/CropAdvisory/DiseaseDetection";
import GrowthSchedule from "./components/Farmer/CropAdvisory/GrowthSchedule";
import GovernmentSchemes from "./components/Farmer/govtschemes/GovernmentSchemes";
import {VoiceAssistant} from "./components/Farmer/Dashboard/VoiceAssistant";
import Market from "./components/Farmer/MarketSales/Market";
import NotificationPanel from "./components/Farmer/Dashboard/Notifications";
import Profile from "./components/Farmer/Dashboard/Profile";

const App = () => {
  return (
    <Router>
      <Routes>
        {/* Redirect "/" to "/farmer" */}
        <Route path="/" element={<Navigate to="/farmer" />} />
        <Route path="/farmer" element={<FarmerDashboard />} />
        <Route 
            path="/crop-advisory" 
            element={<CropAdvisory userLocation="Punjab, India" />} 
          />
          <Route 
            path="/AI-suggestions" 
            element={<AISuggestions userLocation="Punjab, India" />} 
          />
          <Route 
            path="/Soil-testing" 
            element={<SoilTesting userLocation="Punjab, India" />} 
          />
          <Route 
            path="/disease-detection" 
            element={<DiseaseDetection userLocation="Punjab, India" />} 
          />
          <Route 
            path="/growth-schedule" 
            element={<GrowthSchedule userLocation="Punjab, India" />} 
          />
          <Route path="/govt-schemes" element={<GovernmentSchemes/>} />
           <Route 
          path="/voice-assist" 
          element={
            <VoiceAssistant 
              isOpen={true}
              onClose={() => window.history.back()} // Go back to previous page
              userRole="farmer" // Set appropriate role
            />
          } 
        />
        <Route path="/market" element={<Market />} />
        <Route 
          path="/notifications" 
          element={
            <NotificationPanel 
              isOpen={true}
              onClose={() => window.history.back()}
              userRole="farmer"
            />
          } 
        />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
};

export default App;