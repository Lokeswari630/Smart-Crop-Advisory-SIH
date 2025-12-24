import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "./Analytics.css";

export default function Analytics() {
  const navigate = useNavigate();
  return (
      <div className="analytics-container">
      {/* Header */}
      <div className="analytics-header1">
        <button className="back-btn" onClick={() => navigate("/officer/dashboard")}>
  <ArrowLeft size={18} />
  Back
</button>
        <div>
          <h1 className="analytics-title">Analytics Dashboard</h1>
          <p className="analytics-subtitle">Track your performance and insights</p>
        </div>
      </div>
      {/* Top Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div>
            <h2 className="stat-value">₹45.2L</h2>
            <p className="stat-label">Total Procured</p>
            <span className="stat-change positive">+12% this month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📈</div>
          <div>
            <h2 className="stat-value">1,245</h2>
            <p className="stat-label">Quintals</p>
            <span className="stat-change positive">+8% this month</span>
          </div>
        </div>
      </div>

      {/* Crop Distribution */}
      <div className="section-card">
        <h3 className="section-title">Crop Distribution</h3>
        <div className="progress-row">
          <span>Rice</span>
          <div className="progress-bar">
            <div className="progress-fill rice" style={{ width: "45%" }}></div>
          </div>
          <span>45%</span>
        </div>

        <div className="progress-row">
          <span>Wheat</span>
          <div className="progress-bar">
            <div className="progress-fill wheat" style={{ width: "30%" }}></div>
          </div>
          <span>30%</span>
        </div>

        <div className="progress-row">
          <span>Cotton</span>
          <div className="progress-bar">
            <div className="progress-fill cotton" style={{ width: "15%" }}></div>
          </div>
          <span>15%</span>
        </div>

        <div className="progress-row">
          <span>Sugarcane</span>
          <div className="progress-bar">
            <div className="progress-fill sugarcane" style={{ width: "10%" }}></div>
          </div>
          <span>10%</span>
        </div>
      </div>

      {/* Regional Performance */}
      <div className="section-card">
        <h3 className="section-title">Regional Performance</h3>

        <div className="region-card region-punjab">
          <div>
            <h4>Punjab Region</h4>
            <p className="region-sub">52 farmers • 285 quintals</p>
          </div>
          <div className="region-stats">
            <span className="region-value">₹18.5L</span>
            <span className="region-change positive">+15%</span>
          </div>
        </div>

        <div className="region-card region-haryana">
          <div>
            <h4>Haryana Region</h4>
            <p className="region-sub">38 farmers • 220 quintals</p>
          </div>
          <div className="region-stats">
            <span className="region-value">₹12.8L</span>
            <span className="region-change positive">+8%</span>
          </div>
        </div>

        <div className="region-card region-gujarat">
          <div>
            <h4>Gujarat Region</h4>
            <p className="region-sub">29 farmers • 185 quintals</p>
          </div>
          <div className="region-stats">
            <span className="region-value">₹9.4L</span>
            <span className="region-change positive">+5%</span>
          </div>
        </div>
      </div>
    </div>
  );
}