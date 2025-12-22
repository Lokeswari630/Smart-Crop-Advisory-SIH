import React from 'react';
import { Link } from 'react-router-dom';
import { FaBell, FaUser } from 'react-icons/fa';

const TopNav = ({ onLogout }) => {
  return (
    <header className="bg-white shadow-sm">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center">
          <h2 className="text-xl font-semibold text-gray-800">Farmer Dashboard</h2>
        </div>
        
        <div className="flex items-center space-x-4">
          <Link 
            to="/farmer/notifications" 
            className="p-2 text-gray-600 hover:text-green-600 relative"
          >
            <FaBell size={20} />
            <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
          </Link>
          
          <div className="relative group">
            <button className="flex items-center space-x-2 focus:outline-none">
              <div className="h-8 w-8 rounded-full bg-green-600 flex items-center justify-center text-white">
                <FaUser />
              </div>
              <span className="text-sm font-medium text-gray-700">Farmer</span>
            </button>
            
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 hidden group-hover:block">
              <Link
                to="/farmer/profile"
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Profile
              </Link>
              <button
                onClick={onLogout}
                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
