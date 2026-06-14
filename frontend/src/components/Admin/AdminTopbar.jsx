import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBars, FaBell, FaCog, FaSignOutAlt, FaMoon, FaSun } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const AdminTopbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="fixed top-0 left-0 right-0 md:left-64 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-30 transition-all">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Mobile Menu Toggle */}
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
        >
          <FaBars size={20} className="text-gray-700 dark:text-gray-300" />
        </button>

        {/* Title (Hidden on Mobile) */}
        <h1 className="hidden sm:block text-xl font-bold text-gray-900 dark:text-white flex-1 ml-4">
          Hospital Locator Admin
        </h1>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
            title="Toggle theme"
          >
            {isDark ? (
              <FaSun size={18} className="text-yellow-500" />
            ) : (
              <FaMoon size={18} className="text-gray-700" />
            )}
          </button>

          {/* Notifications */}
          <button className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
            <FaBell size={18} className="text-gray-700 dark:text-gray-300" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* User Menu */}
          <div className="flex items-center space-x-3 pl-4 border-l border-gray-200 dark:border-gray-700">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">{user?.full_name || 'Admin'}</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
              {user?.full_name?.charAt(0) || 'A'}
            </div>

            {/* Dropdown Menu */}
            <div className="hidden sm:flex items-center space-x-2 ml-2">
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition" title="Settings">
                <FaCog size={18} className="text-gray-700 dark:text-gray-300" />
              </button>
              <button
                onClick={handleLogout}
                className="p-2 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition"
                title="Logout"
              >
                <FaSignOutAlt size={18} className="text-red-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminTopbar;
