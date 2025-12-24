import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "./auth.css";

export function AuthForm({ role, onAuthComplete, onBack }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    const payload = isLogin
      ? { mobile: formData.mobile }
      : {
          name: formData.name,
          mobile: formData.mobile,
          email: formData.email || null,
          location: formData.location,
          role: resolvedRole,
          experience: formData.experience || null,
          organization: formData.organization || null,
          buyerType: formData.buyerType || null,
        };

    try {
      const res = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Auth failed');

      // Store JWT token and user info
      const userWithAuth = { ...data.user, isAuthenticated: true, token: data.token };
      localStorage.setItem('user', JSON.stringify(userWithAuth));

      if (typeof onAuthComplete === 'function') {
        onAuthComplete(userWithAuth);
      } else {
        const routeMap = { farmer: '/farmer', officer: '/officer', buyer: '/buyer/dashboard' };
        const targetRoute = routeMap[resolvedRole] || '/';
        navigate(targetRoute);
      }
    } catch (err) {
      console.error('Auth error:', err);
      alert(err.message || 'Authentication failed');
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateOtp = () => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otp);
    setIsOtpSent(true);
    setShowOtpInput(true);
    alert(`OTP sent to your mobile: ${otp} (In production, this would be sent via SMS)`);
  };

  const handleLoginWithOtp = async (e) => {
    e.preventDefault();
    
    if (!formData.mobile) {
      alert('Please enter your mobile number');
      return;
    }

    if (!isOtpSent) {
      generateOtp();
      return;
    }

    if (otpInput !== generatedOtp) {
      alert('Invalid OTP. Please try again.');
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mobile: formData.mobile }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');

      // Store JWT token and user info
      const userWithAuth = { ...data.user, isAuthenticated: true, token: data.token };
      localStorage.setItem('user', JSON.stringify(userWithAuth));

      // Use the actual user role from API response instead of resolvedRole
      const actualUserRole = data.user?.role || resolvedRole;
      
      if (typeof onAuthComplete === 'function') {
        onAuthComplete(userWithAuth);
      } else {
        const routeMap = { farmer: '/farmer', officer: '/officer', buyer: '/buyer/dashboard' };
        const targetRoute = routeMap[actualUserRole] || '/';
        navigate(targetRoute);
      }
    } catch (err) {
      console.error('Login error:', err);
      alert(err.message || 'Login failed');
    }
  };

  const resetOtp = () => {
    setShowOtpInput(false);
    setGeneratedOtp("");
    setOtpInput("");
    setIsOtpSent(false);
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
          onClick={() => navigate("/")}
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
                  {resolvedRole === "officer" ? (
                    // Officer login without OTP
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
                        Login
                      </button>
                    </form>
                  ) : (
                    // Farmer and Buyer login with OTP
                    <form onSubmit={handleLoginWithOtp} className="auth-form-wrapper">
                      <div className="auth-field-group auth-slide-in delay-100">
                        <label htmlFor="auth-mobile" className="auth-field-label">Mobile Number</label>
                        <input
                          id="auth-mobile"
                          type="tel"
                          placeholder="Enter your mobile number"
                          value={formData.mobile}
                          onChange={(e) => handleInputChange("mobile", e.target.value)}
                          className="auth-form-input"
                          disabled={isOtpSent}
                          required
                        />
                      </div>
                      
                      {showOtpInput && (
                        <div className="auth-field-group auth-slide-in delay-150">
                          <label htmlFor="auth-otp" className="auth-field-label">Enter OTP</label>
                          <input
                            id="auth-otp"
                            type="text"
                            placeholder="Enter 6-digit OTP"
                            value={otpInput}
                            onChange={(e) => setOtpInput(e.target.value)}
                            className="auth-form-input"
                            maxLength={6}
                            required
                          />
                          <button 
                            type="button" 
                            onClick={resetOtp}
                            className="auth-resend-btn"
                          >
                            Change Number
                          </button>
                        </div>
                      )}
                      
                      <button type="submit" className="auth-submit-btn auth-slide-in delay-200">
                        {isOtpSent ? "Verify OTP" : "Login with OTP"}
                      </button>
                      
                      {isOtpSent && (
                        <button 
                          type="button" 
                          onClick={generateOtp}
                          className="auth-resend-otp-btn auth-slide-in delay-250"
                        >
                          Resend OTP
                        </button>
                      )}
                    </form>
                  )}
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
                            <option value="Restaurant">Restaurant</option>
                            <option value="Mart">Mart/Supermarket</option>
                            <option value="Community">Community Organization</option>
                            <option value="General">General Store</option>
                            <option value="Customer">Customer</option>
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