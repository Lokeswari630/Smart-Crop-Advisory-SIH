import { useState, useEffect } from "react";
import { Users, FileText, CheckCircle, X, Cloud, Sun, Droplets, Wind, Thermometer } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./OfficerDashboard.css";

export function OfficerDashboard({ userData, onLogout }) {
  // State Management Section
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [userName, setUserName] = useState("Officer");
  const [userLocation, setUserLocation] = useState("Fetching location...");
  const [currentTime, setCurrentTime] = useState(new Date());
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.name) setUserName(parsed.name);
        if (parsed?.location) setUserLocation(parsed.location);
      }
    } catch (e) {
      console.error('Failed to load user from localStorage', e);
    }
  }, []);

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  // Data Section
  const mockCropRequests = [
    {
      id: "REQ001",
      farmerName: "Raj Kumar",
      cropType: "Basmati Rice",
      quantity: 25,
      pricePerQuintal: 2350,
      totalAmount: 58750,
      currency: "$",
      status: "pending"
    },
    {
      id: "REQ002",
      farmerName: "Priya Singh",
      cropType: "Wheat",
      quantity: 15,
      pricePerQuintal: 2100,
      totalAmount: 31500,
      currency: "₹",
      status: "pending"
    }
  ];

  // Event Handlers Section
  const handleApproveRequest = (requestId) => {
    console.log("Approving request:", requestId);
  };

  const handleRejectRequest = (requestId) => {
    console.log("Rejecting request:", requestId);
  };

  const handleNotificationClick = () => {
    console.log("Notifications clicked");
    setShowNotifications(!showNotifications);
  };

  const handleProfileClick = () => {
    console.log("Profile clicked");
    setShowProfile(!showProfile);
  };

  // Render different content based on active tab
  const renderTabContent = () => {
    switch(activeTab) {
      case "farmers":
        return (
          <div className="tab-content">
            <h2 className="section-title">Farmers Management</h2>
          </div>
        );
      case "schedule-visit":
        return (
          <div className="tab-content">
            <h2 className="section-title">Schedule Visit</h2>
          </div>
        );
      case "analytics":
        return (
          <div className="tab-content">
            <h2 className="section-title">Analytics Dashboard</h2>
          </div>
        );
      case "profile":
        return (
          <div className="tab-content">
            <h2 className="section-title">Officer Profile</h2>
          </div>
        );
      default: // dashboard
        return (
          <section className="dashboard-tab">
            {/* WEATHER CARD */}
            <section className="weather-section">
              <div className="weather-card">
                <div className="weather-header">
                  <div className="weather-title">
                    <Cloud className="weather-icon" />
                    <h3>Today's Weather</h3>
                  </div>
                  <span className="weather-time">
                    Today, {currentTime.toLocaleTimeString('en-US', { 
                      hour: 'numeric', 
                      minute: '2-digit',
                      hour12: true 
                    })}
                  </span>
                </div>
                
                <div className="weather-main">
                  <div className="weather-display">
                    <Sun className="sun-icon" />
                    <div className="temperature-info">
                      <span className="temperature">28°C</span>
                      <span className="weather-condition">Partly Cloudy</span>
                    </div>
                  </div>
                </div>
                
                <div className="weather-divider"></div>
                
                <div className="weather-stats">
                  <div className="weather-stat">
                    <Droplets className="stat-icon" />
                    <span className="stat-label">Humidity</span>
                    <span className="stat-value">68%</span>
                  </div>
                  
                  <div className="weather-stat">
                    <Wind className="stat-icon" />
                    <span className="stat-label">Wind</span>
                    <span className="stat-value">12 km/h</span>
                  </div>
                  
                  <div className="weather-stat">
                    <Thermometer className="stat-icon" />
                    <span className="stat-label">Feels like</span>
                    <span className="stat-value">31°C</span>
                  </div>
                </div>
              </div>
            </section>

            {/* FARMER MANAGEMENT */}
            <section className="farmer-management-section">
              <h2 className="section-title">Farmer Management</h2>
              <div className="stats-grid">
                <article className="stat-card">
                  <Users className="stat-icon" />
                  <div className="stat-content">
                    <h3>156</h3>
                    <p>Farmers Managed</p>
                  </div>
                </article>
                
                <article className="stat-card">
                  <FileText className="stat-icon" />
                  <div className="stat-content">
                    <h3>{mockCropRequests.filter(r => r.status === "pending").length}</h3>
                    <p>Pending Requests</p>
                  </div>
                </article>
              </div>
            </section>

            {/* PENDING APPROVALS */}
            <section className="approvals-section">
              <header className="section-header">
                <h2 className="section-title">Pending Approvals</h2>
              </header>
              
              <div className="approvals-list">
                {mockCropRequests.filter(r => r.status === "pending").map((request) => (
                  <article key={request.id} className="approval-card">
                    <header className="approval-header">
                      <div>
                        <h3>{request.cropType}</h3>
                        <p className="farmer-info">by {request.farmerName}</p>
                      </div>
                    </header>
                    
                    <div className="approval-details">
                      <p className="quantity-info">Quantity: {request.quantity} quintals</p>
                      <p className="amount-display">Amount: {request.currency}{request.totalAmount.toLocaleString()}</p>
                    </div>
                    
                    <div className="approval-buttons">
                      <button 
                        className="btn btn-approve"
                        onClick={() => handleApproveRequest(request.id)}
                      >
                        <CheckCircle size={14} />
                        Approve
                      </button>
                      
                      <button 
                        className="btn btn-reject"
                        onClick={() => handleRejectRequest(request.id)}
                      >
                        <X size={14} />
                        Reject
                      </button>
                    </div>
                  </article>
                ))}
              </div>
              
              <footer className="view-all-section">
                <button className="view-all-btn" onClick={() => navigate("/officer/farmers")}>View All Requests</button>
              </footer>
            </section>

            {/* GOVERNMENT SCHEMES */}
            <section className="schemes-section">
              <header className="section-header">
                <h3 className="card-title">
                  <FileText className="icon" />
                  Government Schemes
                </h3>
                <button className="view-all-btn" onClick={() => navigate("/officer/govt-schemes")}>View All</button>
              </header>
              <div className="scheme active">
                <div className="scheme-header">
                  <div>
                    <h4>PM-KISAN Scheme</h4>
                    <p>Direct income support for farmers</p>
                  </div>
                  <span className="tag active">Active</span>
                </div>
                <small>Next installment: ₹2,000 due in 15 days</small>
                <button className="btn outline-btn">View Details</button>
              </div>
              <div className="scheme new">
                <div className="scheme-header">
                  <div>
                    <h4>Crop Insurance Scheme</h4>
                    <p>Protect your crops against natural calamities</p>
                  </div>
                  <span className="tag new">New</span>
                </div>
                <small>Application deadline: 30 days left</small>
                <button className="btn primary-btn">Apply Now</button>
              </div>
            </section>
          </section>
        );
    }
  };

  return (
    <>{renderTabContent()}</>
  );
}
export default OfficerDashboard;