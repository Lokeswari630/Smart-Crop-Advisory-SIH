import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Users, Briefcase, ShoppingCart, Wheat } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Role.css";

export function RoleSelection({ onRoleSelect }) {
  const roles = [
    {
      id: "farmer",
      title: "Farmer",
      description: "Get AI-powered crop suggestions, disease detection, and market insights",
      icon: Wheat,
      color: "bg-green-100 text-green-700 border-green-200",
      hoverColor: "hover:bg-green-50 hover:border-green-300",
      emoji: "🌾"
    },
    {
      id: "officer",
      title: "Agricultural Officer", 
      description: "Support farmers with expert guidance and government scheme information",
      icon: Briefcase,
      color: "bg-yellow-100 text-yellow-700 border-yellow-200",
      hoverColor: "hover:bg-yellow-50 hover:border-yellow-300",
      emoji: "👨‍🌾"
    },
    {
      id: "buyer",
      title: "Buyer",
      description: "Connect with farmers, browse crops, and make purchases directly",
      icon: ShoppingCart,
      color: "bg-orange-100 text-orange-700 border-orange-200",
      hoverColor: "hover:bg-orange-50 hover:border-orange-300",
      emoji: "🛒"
    }
  ];
  const navigate = useNavigate();

  const handleRoleSelect = (roleId) => {
    if (typeof onRoleSelect === "function") {
      onRoleSelect(roleId);
    }
    // Navigate to auth page after a short delay to ensure state updates
    setTimeout(() => {
      navigate('/auth');
    }, 100);
  };

  return (
    <div className="role-container">
      {/* Agricultural background pattern */}
      <div className="role-background">
        <div className="role-emoji role-emoji-1 agri-bounce delay-0">🌾</div>
        <div className="role-emoji role-emoji-2 agri-bounce delay-800">🚜</div>
        <div className="role-emoji role-emoji-3 agri-bounce delay-1200">🌿</div>
        <div className="role-emoji role-emoji-4 agri-bounce delay-1600">🌽</div>
        <div className="role-emoji role-emoji-5 agri-bounce delay-2000">🌱</div>
      </div>
      
      <div className="role-content-wrapper">
        <div className="role-header agri-fade-in">
          <div className="role-logo-container">
            <div className="role-logo agri-pulse">
              🌾
            </div>
          </div>
          <h1 className="role-title">Smart Crop Advisory System</h1>
          <p className="role-subtitle">Choose your role to get started</p>
        </div>
        
        <div className="role-grid">
          {roles.map((role, index) => {
            const IconComponent = role.icon;
            return (
              <Card
                key={role.id}
                className={`role-card ${role.hoverColor} agri-card-shadow agri-slide-up`}
                style={{ animationDelay: `${index * 200}ms` }}
                onClick={() => handleRoleSelect(role.id)}
              >
                <CardContent className="role-card-content">
                  <div className="role-icon-container">
                    <div className="role-emoji-large transition-transform duration-300 hover:scale-110">{role.emoji}</div>
                    <div className={`role-icon-wrapper ${role.color} transition-all duration-300 hover:scale-110 hover:rotate-12`}>
                      <IconComponent className="role-icon" />
                    </div>
                  </div>
                  <h3 className="role-card-title">{role.title}</h3>
                  <p className="role-card-description">{role.description}</p>
                  <Button className="role-card-button agri-gradient">
                    Continue as {role.title}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="role-footer agri-slide-up delay-600">
          <div className="role-footer-card agri-card-shadow agri-glass-effect transition-all duration-300 hover:scale-105">
            <p className="role-footer-title">
              🌾 Empowering Agriculture Through Technology 🌾
            </p>
            <p className="role-footer-subtitle">
              Data-driven insights • AI-powered solutions • Community connected
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default RoleSelection;