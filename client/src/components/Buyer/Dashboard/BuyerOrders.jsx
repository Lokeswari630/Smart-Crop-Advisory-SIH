import React, { useState } from "react";
import { ArrowLeft, Package, Truck, CheckCircle, Clock, XCircle } from "lucide-react";
import { Button } from "../../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Badge } from "../../../ui/badge";

import BuyerMobileHeader from "./BuyerMobileHeader";

export default function BuyerOrders({ userData, onLogout }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const orders = [
    {
      id: "ORD001",
      crop: "Basmati Rice",
      farmer: "Raj Kumar",
      quantity: "10 quintals",
      amount: 23500,
      status: "confirmed",
      orderDate: "2024-12-20",
      deliveryDate: "2024-12-25"
    },
    {
      id: "ORD002", 
      crop: "Organic Wheat",
      farmer: "Priya Singh",
      quantity: "5 quintals",
      amount: 14000,
      status: "in-transit",
      orderDate: "2024-12-18",
      deliveryDate: "2024-12-28"
    },
    {
      id: "ORD003",
      crop: "Yellow Corn",
      farmer: "Amit Kumar",
      quantity: "8 quintals", 
      amount: 16800,
      status: "delivered",
      orderDate: "2024-12-15",
      deliveryDate: "2024-12-20"
    },
    {
      id: "ORD004",
      crop: "Green Peas",
      farmer: "Sunita Devi",
      quantity: "3 quintals",
      amount: 9000,
      status: "cancelled",
      orderDate: "2024-12-10",
      deliveryDate: null
    }
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case "confirmed":
        return <Badge className="status-confirmed">Confirmed</Badge>;
      case "in-transit":
        return <Badge className="status-transit">In Transit</Badge>;
      case "delivered":
        return <Badge className="status-delivered">Delivered</Badge>;
      case "cancelled":
        return <Badge className="status-cancelled">Cancelled</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle size={16} className="status-icon confirmed" />;
      case "in-transit":
        return <Truck size={16} className="status-icon transit" />;
      case "delivered":
        return <CheckCircle size={16} className="status-icon delivered" />;
      case "cancelled":
        return <XCircle size={16} className="status-icon cancelled" />;
      default:
        return <Clock size={16} className="status-icon" />;
    }
  };

  const filteredOrders = activeFilter === "all" 
    ? orders 
    : orders.filter(order => order.status === activeFilter);

  return (
    <div className="buyer-orders">
      <BuyerMobileHeader
        title="My Orders"
        userName={userData.name}
        onLogout={onLogout}
        showBackButton={true}
        onBack={() => window.history.back()}
      />

      <div className="buyer-container">
        {/* Filter Tabs */}
        <div className="order-filters">
          <Button
            variant={activeFilter === "all" ? "default" : "outline"}
            onClick={() => setActiveFilter("all")}
            className="filter-btn"
          >
            All ({orders.length})
          </Button>
          <Button
            variant={activeFilter === "confirmed" ? "default" : "outline"}
            onClick={() => setActiveFilter("confirmed")}
            className="filter-btn"
          >
            Confirmed ({orders.filter(o => o.status === "confirmed").length})
          </Button>
          <Button
            variant={activeFilter === "in-transit" ? "default" : "outline"}
            onClick={() => setActiveFilter("in-transit")}
            className="filter-btn"
          >
            In Transit ({orders.filter(o => o.status === "in-transit").length})
          </Button>
          <Button
            variant={activeFilter === "delivered" ? "default" : "outline"}
            onClick={() => setActiveFilter("delivered")}
            className="filter-btn"
          >
            Delivered ({orders.filter(o => o.status === "delivered").length})
          </Button>
        </div>

        {/* Orders List */}
        <div className="orders-list">
          {filteredOrders.map((order) => (
            <Card key={order.id} className="order-card">
              <CardContent>
                <div className="order-header">
                  <div className="order-info">
                    <h3 className="order-crop">{order.crop}</h3>
                    <p className="order-farmer">👨‍🌾 {order.farmer}</p>
                    <p className="order-quantity">📦 {order.quantity}</p>
                  </div>
                  <div className="order-status">
                    {getStatusIcon(order.status)}
                    {getStatusBadge(order.status)}
                  </div>
                </div>

                <div className="order-details">
                  <div className="detail-row">
                    <span className="label">Order ID:</span>
                    <span className="value">{order.id}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Amount:</span>
                    <span className="value amount">₹{order.amount.toLocaleString()}</span>
                  </div>
                  <div className="detail-row">
                    <span className="label">Order Date:</span>
                    <span className="value">{order.orderDate}</span>
                  </div>
                  {order.deliveryDate && (
                    <div className="detail-row">
                      <span className="label">Delivery Date:</span>
                      <span className="value">{order.deliveryDate}</span>
                    </div>
                  )}
                </div>

                <div className="order-actions">
                  {order.status === "confirmed" && (
                    <Button size="sm" variant="outline" className="action-btn">
                      Contact Farmer
                    </Button>
                  )}
                  {order.status === "in-transit" && (
                    <Button size="sm" className="action-btn">
                      Track Order
                    </Button>
                  )}
                  {order.status === "delivered" && (
                    <Button size="sm" variant="outline" className="action-btn">
                      Order Again
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="empty-orders">
            <Package size={48} className="empty-icon" />
            <h3>No orders found</h3>
            <p>
              {activeFilter === "all" 
                ? "You haven't placed any orders yet." 
                : `No ${activeFilter} orders found.`}
            </p>
            <Button onClick={() => window.history.back()}>
              Start Shopping
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
