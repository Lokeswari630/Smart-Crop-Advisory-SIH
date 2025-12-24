import React, { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, ShoppingCart, User, Package } from 'lucide-react';
import './BottomNavigator.css';

const BottomNavigator = ({ activeTab, onTabChange }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const derivedActiveTab = useMemo(() => {
    const path = location.pathname;
    if (path.startsWith('/buyer/profile')) return 'profile';
    if (path.startsWith('/buyer/orders')) return 'orders';
    if (path.startsWith('/buyer/browse')) return 'browse';
    if (path.startsWith('/buyer/dashboard') || path === '/buyer') return 'dashboard';
    return 'dashboard';
  }, [location.pathname]);

  const currentActive = activeTab || derivedActiveTab;

  const navItems = [
    { id: "dashboard", icon: Home, label: "Dashboard", path: "/buyer/dashboard" },
    { id: "browse", icon: ShoppingCart, label: "Browse", path: "/buyer/browse" },
    { id: "orders", icon: Package, label: "Orders", path: "/buyer/orders" },
    { id: "profile", icon: User, label: "Profile", path: "/buyer/profile" }
  ];

  return (
    <div className="bottom-navigator">
      {navItems.map((item) => (
        <button
          key={item.id}
          className={`nav-item ${currentActive === item.id ? 'active' : ''}`}
          onClick={() => {
            if (typeof onTabChange === 'function') {
              onTabChange(item.id);
            } else {
              navigate(item.path);
            }
          }}
        >
          <item.icon size={20} />
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export default BottomNavigator;
