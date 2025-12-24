import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Edit,
  Save,
  Camera,
  ShoppingBag,
  TrendingUp,
  LogOut
} from "lucide-react";
import "./BuyerProfile.css";

import BuyerMobileHeader from "./BuyerMobileHeader";
import BottomNavigator from "./BottomNavigator";

export default function BuyerProfile({ userData, onLogout }) {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const [buyer, setBuyer] = useState({
    name: "",
    mobile: "",
    location: "",
    buyerType: ""
  });

  useEffect(() => {
    setBuyer({
      name: userData?.name || "Ramesh Traders",
      mobile: userData?.mobile || "",
      location: userData?.location || "",
      buyerType: userData?.buyerType || "Wholesale Buyer",
    });
  }, [userData]);

  const handleSave = () => {
    setIsEditing(false);
    alert("Profile updated successfully");
  };

  return (
    <div
      className="buyer-profile-page"
      style={{
        backgroundImage: `linear-gradient(rgba(249, 250, 251, 0.78), rgba(249, 250, 251, 0.78)), url(${process.env.PUBLIC_URL}/images/Farming.png)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <BuyerMobileHeader
        title="Buyer Profile"
        userName={buyer.name || userData?.name || "Buyer"}
        onLogout={onLogout}
        showBackButton={true}
        onBack={() => navigate("/buyer/dashboard")}
      />

      <div className="profile-panel">

        {/* Profile Info */}
        <div className="profile-card">
          <div className="profile-avatar">
            <User />
            {isEditing && (
              <button className="camera-btn">
                <Camera size={14} />
              </button>
            )}
          </div>

          <h3>{buyer.name}</h3>
          <p className="role">Buyer</p>

          {!isEditing ? (
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              <Edit size={16} /> Edit Profile
            </button>
          ) : (
            <button className="save-btn" onClick={handleSave}>
              <Save size={16} /> Save
            </button>
          )}
        </div>

        {/* Buyer Details */}
        <div className="details-card">
          <label>Name</label>
          {isEditing ? (
            <input
              value={buyer.name}
              onChange={(e) =>
                setBuyer({ ...buyer, name: e.target.value })
              }
            />
          ) : (
            <p>{buyer.name}</p>
          )}

          <label>Mobile</label>
          {isEditing ? (
            <input
              value={buyer.mobile}
              onChange={(e) =>
                setBuyer({ ...buyer, mobile: e.target.value })
              }
            />
          ) : (
            <p>{buyer.mobile}</p>
          )}

          <label>Location</label>
          {isEditing ? (
            <input
              value={buyer.location}
              onChange={(e) =>
                setBuyer({ ...buyer, location: e.target.value })
              }
            />
          ) : (
            <p>{buyer.location}</p>
          )}

          <label>Buyer Type</label>
          {isEditing ? (
            <input
              value={buyer.buyerType}
              onChange={(e) =>
                setBuyer({ ...buyer, buyerType: e.target.value })
              }
            />
          ) : (
            <p>{buyer.buyerType}</p>
          )}
        </div>

        {/* Purchase History */}
        <div className="details-card">
          <h4>
            <ShoppingBag size={16} /> Purchase History
          </h4>

          <div className="history-item">
            <span>Rice – 10 Quintals</span>
            <span className="status delivered">Delivered</span>
          </div>

          <div className="history-item">
            <span>Wheat – 8 Quintals</span>
            <span className="status transit">In Transit</span>
          </div>
        </div>

        {/* Activity */}
        <div className="details-card">
          <h4>
            <TrendingUp size={16} /> Recent Activity
          </h4>
          <p>📈 Market price alert received</p>
          <p>🛒 Order placed yesterday</p>
        </div>

        {/* Logout */}
        <button
          className="logout-btn"
          onClick={() => {
            onLogout();
          }}
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
      <BottomNavigator />
    </div>
  );
}
