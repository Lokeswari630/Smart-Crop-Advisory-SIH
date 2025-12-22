import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaHome, 
  FaLeaf, 
  FaFlask, 
  FaBug, 
  FaCalendarAlt, 
  FaClipboardList, 
  FaMicrophone, 
  FaShoppingCart, 
  FaBell, 
  FaUser,
  FaSignOutAlt
} from 'react-icons/fa';

const Sidebar = ({ onLogout }) => {
  const location = useLocation();
  
  const navItems = [
    { to: '/farmer/dashboard', icon: <FaHome />, label: 'Dashboard' },
    { to: '/farmer/crop-advisory', icon: <FaLeaf />, label: 'Crop Advisory' },
    { to: '/farmer/soil-testing', icon: <FaFlask />, label: 'Soil Testing' },
    { to: '/farmer/disease-detection', icon: <FaBug />, label: 'Disease Detection' },
    { to: '/farmer/growth-schedule', icon: <FaCalendarAlt />, label: 'Growth Schedule' },
    { to: '/farmer/govt-schemes', icon: <FaClipboardList />, label: 'Govt. Schemes' },
    { to: '/farmer/voice-assist', icon: <FaMicrophone />, label: 'Voice Assistant' },
    { to: '/farmer/market', icon: <FaShoppingCart />, label: 'Market' },
    { to: '/farmer/notifications', icon: <FaBell />, label: 'Notifications' },
    { to: '/farmer/profile', icon: <FaUser />, label: 'Profile' },
  ];

  return (
    <div className="w-64 bg-green-800 text-white flex flex-col h-full">
      <div className="p-4 border-b border-green-700">
        <h1 className="text-2xl font-bold">Farmer Portal</h1>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4">
        <ul>
          {navItems.map((item) => (
            <li key={item.to} className="mb-1">
              <Link
                to={item.to}
                className={`flex items-center px-4 py-3 text-sm font-medium ${
                  location.pathname === item.to
                    ? 'bg-green-700 text-white'
                    : 'text-green-100 hover:bg-green-700 hover:text-white'
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-green-700">
        <button
          onClick={onLogout}
          className="flex items-center w-full px-4 py-2 text-sm font-medium text-red-100 hover:bg-red-600 rounded-md"
        >
          <FaSignOutAlt className="mr-3" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
