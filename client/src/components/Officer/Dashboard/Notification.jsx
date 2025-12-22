import { useState } from "react";
import { X, Bell, Cloud, TrendingUp, ShoppingCart, FileText, AlertTriangle } from "lucide-react";
import "./Notification.css";

export function NotificationPanel({ isOpen, onClose, userRole }) {
  const getNotificationsForRole = () => {
    switch (userRole) {
      case "farmer":
        return [
          {
            id: "1",
            type: "weather",
            title: "Weather Alert",
            message: "Heavy rainfall expected in your area tomorrow. Protect your crops accordingly.",
            time: "5 min ago",
            isRead: false
          },
          {
            id: "2",
            type: "ai",
            title: "AI Recommendation",
            message: "Based on soil analysis, consider planting maize in the upcoming season.",
            time: "1 hour ago",
            isRead: false
          },
          {
            id: "3",
            type: "market",
            title: "Price Update",
            message: "Rice prices increased by 8% in your region. Good time to sell!",
            time: "2 hours ago",
            isRead: true
          },
          {
            id: "4",
            type: "scheme",
            title: "Government Scheme",
            message: "New subsidy scheme for organic farming is now available. Apply now!",
            time: "1 day ago",
            isRead: true
          },
          {
            id: "5",
            type: "alert",
            title: "Pest Alert",
            message: "Brown planthopper detected in nearby farms. Monitor your rice crops carefully.",
            time: "3 hours ago",
            isRead: false
          },
          {
            id: "6",
            type: "market",
            title: "New Buyer Interest",
            message: "2 buyers are interested in your wheat crop. Check your offers.",
            time: "6 hours ago",
            isRead: true
          }
        ];
      case "officer":
        return [
          {
            id: "1",
            type: "alert",
            title: "Urgent Approval Required",
            message: "3 crop sale requests pending approval. Action required within 24 hours.",
            time: "5 min ago",
            isRead: false
          },
          {
            id: "2",
            type: "scheme",
            title: "Visit Scheduled",
            message: "Farmer visit scheduled for Raj Kumar at 9:00 AM tomorrow for crop inspection.",
            time: "1 hour ago",
            isRead: false
          },
          {
            id: "3",
            type: "weather",
            title: "Weather Alert for Region",
            message: "Heavy rainfall expected in Punjab region. Alert farmers in your district.",
            time: "2 hours ago",
            isRead: true
          }
        ];
      case "buyer":
        return [
          {
            id: "1",
            type: "order",
            title: "Order Update",
            message: "Your rice order from Raj Kumar is ready for pickup. Quality Grade A.",
            time: "10 min ago",
            isRead: false
          },
          {
            id: "2",
            type: "market",
            title: "New Crops Available",
            message: "Fresh organic vegetables now available from verified farmers in your area.",
            time: "1 hour ago",
            isRead: false
          }
        ];
      default:
        return [];
    }
  };

  const [notifications, setNotifications] = useState(getNotificationsForRole());
  const unreadCount = notifications.filter(n => !n.isRead).length;

  const getNotificationIcon = (type) => {
    switch (type) {
      case "weather":
        return <Cloud className="notification-icon weather-icon" />;
      case "ai":
        return <TrendingUp className="notification-icon ai-icon" />;
      case "market":
        return <ShoppingCart className="notification-icon market-icon" />;
      case "scheme":
        return <FileText className="notification-icon scheme-icon" />;
      case "order":
        return <ShoppingCart className="notification-icon order-icon" />;
      case "alert":
        return <AlertTriangle className="notification-icon alert-icon" />;
      default:
        return <Bell className="notification-icon default-icon" />;
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case "weather":
        return "notification-weather";
      case "ai":
        return "notification-ai";
      case "market":
        return "notification-market";
      case "scheme":
        return "notification-scheme";
      case "order":
        return "notification-order";
      case "alert":
        return "notification-alert";
      default:
        return "notification-default";
    }
  };

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, isRead: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  if (!isOpen) return null;

  return (
    <div className="notification-overlay">
      <div className="notification-panel">
        {/* Header */}
        <div className="notification-header">
          <div className="notification-header-content">
            <Bell className="notification-header-icon" />
            <div>
              <h2 className="notification-title">Notifications</h2>
              {unreadCount > 0 && (
                <span className="notification-count">{unreadCount} unread</span>
              )}
            </div>
          </div>
          
          <div className="notification-actions">
            {unreadCount > 0 && (
              <button 
                className="notification-action-btn mark-all-read"
                onClick={markAllAsRead}
              >
                Mark all read
              </button>
            )}
            <button 
              className="notification-close-btn"
              onClick={onClose}
            >
              <X className="close-icon" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="notification-content">
          {notifications.length === 0 ? (
            <div className="notification-empty">
              <Bell className="empty-icon" />
              <p className="empty-text">No notifications yet</p>
              <p className="empty-subtext">We'll notify you when something important happens</p>
            </div>
          ) : (
            <div className="notification-list">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`notification-item ${getNotificationColor(notification.type)} ${
                    !notification.isRead ? 'notification-unread' : ''
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="notification-icon-container">
                    {getNotificationIcon(notification.type)}
                  </div>
                  
                  <div className="notification-content-container">
                    <div className="notification-header-row">
                      <h3 className="notification-item-title">{notification.title}</h3>
                      {!notification.isRead && (
                        <span className="notification-badge">New</span>
                      )}
                    </div>
                    
                    <p className="notification-message">{notification.message}</p>
                    
                    <div className="notification-footer">
                      <span className="notification-time">{notification.time}</span>
                      {!notification.isRead && (
                        <span className="notification-dot"></span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {notifications.length > 0 && (
          <div className="notification-footer-actions">
            <button 
              className="notification-clear-btn"
              onClick={clearAll}
            >
              Clear all notifications
            </button>
          </div>
        )}
      </div>
    </div>
  );
}