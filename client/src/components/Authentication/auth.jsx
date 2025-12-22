import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "./auth.css";

export function AuthForm({ role, onAuthComplete, onBack }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    location: "",
    experience: "",
    organization: "",
    buyerType: ""
  });
  const navigate = useNavigate();
  const location = useLocation();
  const queryRole = new URLSearchParams(location.search).get("role");
  const resolvedRole = role || queryRole || "farmer";

  const handleSubmit = (e) => {
    e.preventDefault();
    // Create a mock user payload
    const payload = { 
      ...formData, 
      role: resolvedRole,
      isAuthenticated: true,
      lastLogin: new Date().toISOString(),
      id: 'mock-user-' + Math.random().toString(36).substr(2, 9),
      name: formData.name || (resolvedRole === 'officer' ? 'Agricultural Officer' : resolvedRole === 'buyer' ? 'Buyer' : 'Farmer')
    };
    
    console.log('Auth payload:', payload);
    
    // Store user data in localStorage
    localStorage.setItem('user', JSON.stringify(payload));
    
    // Call the auth complete callback if provided (from App.js)
    if (typeof onAuthComplete === "function") {
      onAuthComplete(payload);
    } else {
      // Fallback navigation if onAuthComplete is not provided
      const routeMap = {
        farmer: "/farmer",
        officer: "/officer",
        buyer: "/market",
      };
      const targetRoute = routeMap[resolvedRole] || "/";
      console.log('Fallback navigation to:', targetRoute);
      navigate(targetRoute);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const roleTitle = resolvedRole === "farmer" ? "Farmer" : resolvedRole === "officer" ? "Agricultural Officer" : "Buyer";

  const getRoleEmoji = (r) => {
    switch (r) {
      case "farmer": return "🌾";
      case "officer": return "👨‍🌾";
      case "buyer": return "🛒";
      default: return "🌱";
    }
  };

  return (
    <div className="auth-page-container">
      {/* Agricultural background pattern */}
      <div className="auth-bg-pattern">
        <div className="auth-bg-emoji auth-bg-1 auth-float-anim delay-0">🌾</div>
        <div className="auth-bg-emoji auth-bg-2 auth-float-anim delay-500">🌿</div>
        <div className="auth-bg-emoji auth-bg-3 auth-float-anim delay-1000">🌱</div>
        <div className="auth-bg-emoji auth-bg-4 auth-float-anim delay-1500">🚜</div>
      </div>
      
      <div className="auth-content-area">
        <button
          className="auth-back-btn"
          onClick={() => navigate("/role")}
        >
          <ArrowLeft className="auth-back-icon" />
          Back
        </button>

        <div className="auth-main-card auth-slide-in">
          <div className="auth-card-header">
            <div className="auth-logo-wrapper">
              <div className="auth-role-logo auth-pulse-anim">
                {getRoleEmoji(resolvedRole)}
              </div>
            </div>
            <h2 className="auth-main-title">{roleTitle} Portal</h2>
            <p className="auth-subtitle">
              {isLogin ? "Welcome back! Enter your details to continue" : "Create your account to get started"}
            </p>
          </div>
          <div className="auth-card-body">
            <div className="auth-tabs-container">
              <div className="auth-tabs-header">
                <button 
                  className={`auth-tab-btn ${isLogin ? 'auth-tab-active' : ''}`}
                  onClick={() => setIsLogin(true)}
                >
                  Login
                </button>
                <button 
                  className={`auth-tab-btn ${!isLogin ? 'auth-tab-active' : ''}`}
                  onClick={() => setIsLogin(false)}
                >
                  Register
                </button>
              </div>
              
              {isLogin ? (
                <div className="auth-fade-in">
                  <form onSubmit={handleSubmit} className="auth-form-wrapper">
                    <div className="auth-field-group auth-slide-in delay-100">
                      <label htmlFor="auth-mobile" className="auth-field-label">Mobile Number</label>
                      <input
                        id="auth-mobile"
                        type="tel"
                        placeholder="Enter your mobile number"
                        value={formData.mobile}
                        onChange={(e) => handleInputChange("mobile", e.target.value)}
                        className="auth-form-input"
                        required
                      />
                    </div>
                    <button type="submit" className="auth-submit-btn auth-slide-in delay-200">
                      Login with OTP
                    </button>
                  </form>
                </div>
              ) : (
                <div className="auth-fade-in">
                  <form onSubmit={handleSubmit} className="auth-form-wrapper">
                    <div className="auth-field-group auth-slide-in delay-100">
                      <label htmlFor="auth-name" className="auth-field-label">Full Name</label>
                      <input
                        id="auth-name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        className="auth-form-input"
                        required
                      />
                    </div>
                    
                    <div className="auth-field-group auth-slide-in delay-150">
                      <label htmlFor="auth-mobile-reg" className="auth-field-label">Mobile Number</label>
                      <input
                        id="auth-mobile-reg"
                        type="tel"
                        placeholder="Enter your mobile number"
                        value={formData.mobile}
                        onChange={(e) => handleInputChange("mobile", e.target.value)}
                        className="auth-form-input"
                        required
                      />
                    </div>
                    
                    <div className="auth-field-group auth-slide-in delay-200">
                      <label htmlFor="auth-location" className="auth-field-label">Location</label>
                      <input
                        id="auth-location"
                        placeholder="Enter your location"
                        value={formData.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        className="auth-form-input"
                        required
                      />
                    </div>
                    
                    {role !== "buyer" && (
                      <div className="auth-field-group auth-slide-in delay-250">
                        <label htmlFor="auth-experience" className="auth-field-label">Experience (years)</label>
                        <select
                          id="auth-experience"
                          value={formData.experience}
                          onChange={(e) => handleInputChange("experience", e.target.value)}
                          className="auth-form-select"
                          required
                        >
                          <option value="">Select experience</option>
                          <option value="0-2">0-2 years</option>
                          <option value="3-5">3-5 years</option>
                          <option value="6-10">6-10 years</option>
                          <option value="10+">10+ years</option>
                        </select>
                      </div>
                    )}
                    
                    {role === "buyer" && (
                      <>
                        <div className="auth-field-group auth-slide-in delay-250">
                          <label htmlFor="auth-organization" className="auth-field-label">Organization</label>
                          <input
                            id="auth-organization"
                            placeholder="Enter organization name"
                            value={formData.organization}
                            onChange={(e) => handleInputChange("organization", e.target.value)}
                            className="auth-form-input"
                            required
                          />
                        </div>
                        
                        <div className="auth-field-group auth-slide-in delay-300">
                          <label htmlFor="auth-buyer-type" className="auth-field-label">Buyer Type</label>
                          <select
                            id="auth-buyer-type"
                            value={formData.buyerType}
                            onChange={(e) => handleInputChange("buyerType", e.target.value)}
                            className="auth-form-select"
                            required
                          >
                            <option value="">Select buyer type</option>
                            <option value="restaurant">Restaurant</option>
                            <option value="mart">Mart/Supermarket</option>
                            <option value="community">Community Organization</option>
                            <option value="general">General Store</option>
                          </select>
                        </div>
                      </>
                    )}
                    
                    <button type="submit" className="auth-submit-btn auth-slide-in delay-350">
                      Create Account
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default AuthForm;