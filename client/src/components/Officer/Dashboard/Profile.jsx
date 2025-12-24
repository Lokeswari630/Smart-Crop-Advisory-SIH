import { useState, useEffect } from "react";
import {
  X,
  User,
  Phone,
  MapPin,
  Calendar,
  Edit,
  Save,
  Camera,
  Award,
  TrendingUp,
  LogOut,
  Trash2,
  Mail,
  Shield,
  Building,
  Users,
  FileCheck,
} from "lucide-react";
import "./Profile.css";

export function ProfilePanel({ isOpen, onClose, onUpdateProfile, onLogout }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    location: "",
    role: "officer",
    organization: "",
    employeeId: "",
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const parsed = JSON.parse(raw);
        setFormData({
          name: parsed.name || "",
          mobile: parsed.mobile || "",
          email: parsed.email || "",
          location: parsed.location || "",
          role: parsed.role || "officer",
          organization: parsed.organization || "",
          employeeId: parsed.employeeId || "",
        });
      }
    } catch (e) {
      console.error('Failed to load user from localStorage', e);
    }
  }, []);

  const handleSave = () => {
    onUpdateProfile(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const parsed = JSON.parse(raw);
        setFormData({
          name: parsed.name || "",
          mobile: parsed.mobile || "",
          email: parsed.email || "",
          location: parsed.location || "",
          role: parsed.role || "officer",
          organization: parsed.organization || "",
          employeeId: parsed.employeeId || "",
        });
      }
    } catch (e) {
      console.error('Failed to load user from localStorage', e);
    }
    setIsEditing(false);
  };

  const renderPersonalInfo = () => (
    <div className="profile-card">
      <div className="card-header">
        <div className="card-title-container">
          <h2 className="card-title">Officer Information</h2>
          {!isEditing ? (
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              <Edit className="icon-sm" /> Edit
            </button>
          ) : (
            <div className="edit-actions">
              <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
              <button className="save-btn" onClick={handleSave}>
                <Save className="icon-sm" /> Save
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="card-content">
        {/* Profile Picture */}
        <div className="profile-picture-section">
          <div className="profile-avatar">
            <div className="avatar-circle">
              <Shield className="avatar-icon" />
            </div>
            {isEditing && (
              <button className="camera-btn">
                <Camera className="camera-icon" />
              </button>
            )}
          </div>
          <div className="profile-info">
            <h3>{formData.name}</h3>
            <p className="profile-role">Agriculture Officer</p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="form-fields">
          <div className="field-group">
            <label>Full Name</label>
            {isEditing ? (
              <input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            ) : (
              <p className="field-value">{formData.name}</p>
            )}
          </div>

          <div className="field-group">
            <label>Mobile Number</label>
            {isEditing ? (
              <input
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              />
            ) : (
              <p className="field-value">{formData.mobile}</p>
            )}
          </div>

          <div className="field-group">
            <label>Email Address</label>
            {isEditing ? (
              <input
                type="email"
                value={formData.email || ""}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            ) : (
              <p className="field-value">{formData.email || "officer@agriculture.gov.in"}</p>
            )}
          </div>

          <div className="field-group">
            <label>District</label>
            {isEditing ? (
              <input
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            ) : (
              <p className="field-value">{formData.location}</p>
            )}
          </div>

          <div className="field-group">
            <label>Department</label>
            {isEditing ? (
              <input
                value={formData.organization || ""}
                onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
              />
            ) : (
              <p className="field-value">{formData.organization || "Department of Agriculture"}</p>
            )}
          </div>

          <div className="field-group">
            <label>Employee ID</label>
            {isEditing ? (
              <input
                value={formData.employeeId || ""}
                onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
              />
            ) : (
              <p className="field-value">{formData.employeeId || "AGR-OFF-2024-001"}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderOfficerStats = () => (
    <div className="profile-card">
      <div className="card-header">
        <h2 className="card-title">Officer Statistics</h2>
      </div>
      <div className="card-content">
        <div className="farming-grid">
          <div className="farming-info">
            <Users className="activity-icon green" />
            <span className="info-label">Farmers Managed</span>
            <p className="info-value">156</p>
          </div>
          <div className="farming-info">
            <FileCheck className="activity-icon blue" />
            <span className="info-label">Approvals This Month</span>
            <p className="info-value">89</p>
          </div>
        </div>
        <div className="farming-info">
          <span className="info-label">Performance Rating</span>
          <p className="info-value">⭐ 4.8 / 5</p>
        </div>
      </div>
    </div>
  );

  const renderCurrentTasks = () => (
    <div className="profile-card">
      <div className="card-header">
        <h2 className="card-title">Current Tasks</h2>
      </div>
      <div className="card-content activity-list">
        <div className="activity-item">
          <FileCheck className="activity-icon green" />
          <div className="activity-details">
            <p className="activity-title">Pending Approvals</p>
            <p className="activity-time">12 crop sale requests awaiting review</p>
          </div>
        </div>
        <div className="activity-item">
          <Calendar className="activity-icon blue" />
          <div className="activity-details">
            <p className="activity-title">Farmer Visits</p>
            <p className="activity-time">3 farm visits scheduled this week</p>
          </div>
        </div>
        <div className="activity-item">
          <TrendingUp className="activity-icon orange" />
          <div className="activity-details">
            <p className="activity-title">Report Submission</p>
            <p className="activity-time">Monthly report due in 2 days</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAccountActions = () => (
    <div className="profile-card">
      <div className="card-header">
        <h2 className="card-title">Account Actions</h2>
      </div>
      <div className="card-content actions-list">
        {onLogout && (
          <button
            className="action-btn logout-btn"
            onClick={() => {
              onLogout();
              onClose();
            }}
          >
            <LogOut className="btn-icon" /> Sign Out
          </button>
        )}
        <button
          className="action-btn logout-btn"
          onClick={() => alert("Password change functionality here")}
        >
          <Shield className="btn-icon" /> Change Password
        </button>
        <button
          className="action-btn delete-btn"
          onClick={() =>
            window.confirm("Are you sure you want to delete your account?")
              ? alert("Account deletion functionality here")
              : null
          }
        >
          <Trash2 className="btn-icon" /> Delete Account
        </button>
      </div>
    </div>
  );

  if (!isOpen) return null;

return (
  <div
    className="profile-container"
    style={{
      backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5)), url(${process.env.PUBLIC_URL}/images/farming.png)`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      minHeight: "100vh",
    }}
  >
    {/* Back Button */}
    <button className="back-button" onClick={onClose}>
      <X className="back-icon" /> Back
    </button>

    <div className="profile-content">
      {renderPersonalInfo()}
      {renderOfficerStats()}
      {renderCurrentTasks()}
      {renderAccountActions()}
    </div>
  </div>
);

}

export default ProfilePanel;