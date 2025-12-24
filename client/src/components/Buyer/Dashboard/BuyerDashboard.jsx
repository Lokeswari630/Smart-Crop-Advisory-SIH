import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Phone,
  MessageCircle,
  Star,
  MapPin,
  Package,
  ArrowLeft,
  TrendingUp,
  BarChart3,
  PieChart
} from "lucide-react";

import "./BuyerDashboard.css";

import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Button } from "../../../ui/button";
import { Badge } from "../../../ui/badge";
import { Input } from "../../../ui/Input";
import { Progress } from "../../../ui/progress";

import BuyerMobileHeader from "./BuyerMobileHeader";
import BottomNavigator from "./BottomNavigator";
import NotificationPanel from "../../Farmer/Dashboard/Notifications";
import { VoiceAssistant } from "../../Farmer/Dashboard/VoiceAssistant";

export default function BuyerDashboard({ userData, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();

  const activeTab = useMemo(() => {
    const path = location.pathname;
    if (path.startsWith("/buyer/orders")) return "orders";
    if (path.startsWith("/buyer/browse")) return "browse";
    return "dashboard";
  }, [location.pathname]);

  const handleTabChange = (tab) => {
    const map = {
      dashboard: "/buyer/dashboard",
      browse: "/buyer/browse",
      orders: "/buyer/orders",
      profile: "/buyer/profile",
    };
    navigate(map[tab] || "/buyer/dashboard");
  };

  const titleByTab = {
    dashboard: "Buyer Dashboard",
    browse: "Browse Crops",
    orders: "My Orders",
  };

  const [showNotifications, setShowNotifications] = useState(false);
  const [showVoiceAssistant, setShowVoiceAssistant] = useState(false);
  const [search, setSearch] = useState("");

  const crops = [
    {
      id: 1,
      name: "Basmati Rice",
      price: 2350,
      quantity: 25,
      farmer: "Raj Kumar",
      location: "Punjab",
      rating: 4.8,
      organic: false,
      listedDate: "2024-12-15",
      description: "Premium quality Basmati rice, aged for 12 months"
    },
    {
      id: 2,
      name: "Organic Wheat",
      price: 2800,
      quantity: 15,
      farmer: "Priya Singh",
      location: "Haryana",
      rating: 4.9,
      organic: true,
      listedDate: "2024-12-18",
      description: "Certified organic wheat, no pesticides used"
    }
  ];

  const [orders, setOrders] = useState([
    { 
      id: "ORD001", 
      crop: "Basmati Rice", 
      amount: 23500, 
      status: "Confirmed",
      orderDate: "2024-12-20",
      farmer: "Raj Kumar",
      listedDate: "2024-12-15",
      quantity: 10,
      pricePerQuintal: 2350
    },
    { 
      id: "ORD002", 
      crop: "Organic Wheat", 
      amount: 14000, 
      status: "In Transit",
      orderDate: "2024-12-22",
      farmer: "Priya Singh", 
      listedDate: "2024-12-18",
      quantity: 5,
      pricePerQuintal: 2800
    }
  ]);

  const handlePlaceOrder = (crop) => {
    const today = new Date().toISOString().split('T')[0];
    const newOrder = {
      id: `ORD${String(orders.length + 1).padStart(3, '0')}`,
      crop: crop.name,
      amount: crop.price * 10, // Default 10 quintals
      status: "Pending",
      orderDate: today,
      farmer: crop.farmer,
      listedDate: crop.listedDate,
      quantity: 10,
      pricePerQuintal: crop.price,
      location: crop.location
    };
    
    setOrders([...orders, newOrder]);
    alert(`Order placed successfully! Order ID: ${newOrder.id}`);
  };

  return (
    <div className="buyer-dashboard">
      <BuyerMobileHeader
        title={titleByTab[activeTab] || "Buyer Dashboard"}
        userName={userData?.name || "Buyer"}
        onNotificationClick={() => setShowNotifications(true)}
        onProfileClick={() => navigate("/buyer/profile")}
        onVoiceAssistant={() => setShowVoiceAssistant(true)}
        onLogout={onLogout}
      />

      {/* DASHBOARD */}
      {activeTab === "dashboard" && (
        <div className="buyer-container">
          <div className="stats-grid">
            <div className="stat-card">
              <ShoppingCart />
              <h2>{orders.length}</h2>
              <p>Active Orders</p>
            </div>
            <div className="stat-card">
              <Package />
              <h2>{crops.length}</h2>
              <p>Available Crops</p>
            </div>
          </div>

          <Card className="section-card">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Recent Orders</CardTitle>
                <Button variant="outline" size="sm" onClick={() => navigate("/buyer/orders")}>
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {orders.map(order => (
                <div key={order.id} className="order-item">
                  <span>{order.crop}</span>
                  <Badge>{order.status}</Badge>
                </div>
              ))}
              <Button className="full-btn" onClick={() => navigate("/buyer/browse")}>
                Browse Crops
              </Button>
            </CardContent>
          </Card>

          <Card className="section-card">
            <CardHeader>
              <CardTitle>Market Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="market-trends">
                <div className="trend-item">
                  <span>Rice (Basmati)</span>
                  <span className="trend-price">+8% this week</span>
                </div>
                <div className="trend-item">
                  <span>Wheat</span>
                  <span className="trend-price">Stable</span>
                </div>
                <div className="trend-item">
                  <span>Cotton</span>
                  <span className="trend-price">High demand</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ORDERS */}
      {activeTab === "orders" && (
        <div className="buyer-container">
          <Card className="section-card">
            <CardHeader>
              <CardTitle>My Orders</CardTitle>
            </CardHeader>
            <CardContent>
              {orders.map((order) => (
                <div key={order.id} className="order-item">
                  <span>{order.crop}</span>
                  <Badge>{order.status}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* BROWSE */}
      {activeTab === "browse" && (
        <div className="buyer-container">
          <Button className="back-btn" onClick={() => navigate("/buyer/dashboard")}>
            <ArrowLeft size={16} /> Back
          </Button>

          <Input
            placeholder="Search crops..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          {crops.map(crop => (
            <Card key={crop.id} className="crop-card">
              <CardContent>
                <h3>{crop.name}</h3>
                <p>₹{crop.price} / quintal</p>
                <p>👨‍🌾 {crop.farmer}</p>
                <p>
                  <MapPin size={14} /> {crop.location}
                </p>
                <p>
                  <Star size={14} /> {crop.rating}
                </p>

                <div className="action-row">
                  <Button size="sm" variant="outline">
                    <Phone size={14} /> Call
                  </Button>
                  <Button size="sm" variant="outline">
                    <MessageCircle size={14} /> Chat
                  </Button>
                  <Button size="sm" onClick={() => handlePlaceOrder(crop)}>Order</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      <BottomNavigator
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />

      <NotificationPanel
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        userRole="buyer"
      />

      <VoiceAssistant
        isOpen={showVoiceAssistant}
        onClose={() => setShowVoiceAssistant(false)}
        userRole="buyer"
      />
    </div>
  );
}
