import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaHome,
  FaBuilding,
  FaUsers,
  FaComments,
  FaChartBar,
  FaCog,
  FaFileAlt,
  FaBell,
  FaTimes
} from 'react-icons/fa';

const AdminSidebar = ({ isOpen, setIsOpen }) => {
  const location = useLocation();

  const menuItems = [
    { icon: FaHome, label: 'Dashboard', path: '/admin', badge: null },
    { icon: FaBuilding, label: 'Hospitals', path: '/admin/hospitals', badge: 'Manage' },
    { icon: FaUsers, label: 'Users', path: '/admin/users', badge: '5' },
    { icon: FaComments, label: 'Reviews', path: '/admin/reviews', badge: 'Moderate' },
    { icon: FaChartBar, label: 'Analytics', path: '/admin/analytics', badge: 'New' },
    { icon: FaBell, label: 'Notifications', path: '/admin/notifications', badge: '3' },
    { icon: FaFileAlt, label: 'Reports', path: '/admin/reports', badge: null },
    { icon: FaCog, label: 'Settings', path: '/admin/settings', badge: null }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 h-screen bg-gray-900 text-white w-64 transition-transform duration-300 z-40 ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        {/* Close button for mobile */}
        <button
          onClick={() => setIsOpen(false)}
          className="md:hidden absolute top-4 right-4 p-2 hover:bg-gray-800 rounded-lg transition"
        >
          <FaTimes size={20} />
        </button>

        {/* Logo */}
        <div className="p-6 border-b border-gray-700">
          <Link to="/admin" className="flex items-center space-x-3 font-bold text-lg hover:text-blue-400 transition">
            <span className="text-2xl">⚙️</span>
            <span>Admin Panel</span>
          </Link>
        </div>

        {/* Menu Items */}
        <nav className="mt-8 px-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-lg transition ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon size={18} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                    active
                      ? 'bg-blue-700 text-white'
                      : 'bg-gray-700 text-gray-300'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Divider */}
        <div className="mx-4 my-6 border-t border-gray-700" />

        {/* Support Section */}
        <div className="px-4 py-6 space-y-3">
          <p className="text-xs text-gray-500 uppercase font-semibold">Need Help?</p>
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold text-sm">
            📞 Support
          </button>
          <button className="w-full bg-gray-800 text-gray-300 py-2 rounded-lg hover:bg-gray-700 transition font-semibold text-sm">
            📚 Docs
          </button>
        </div>
      </aside>

      {/* Spacer for desktop */}
      <div className="hidden md:block w-64" />
    </>
  );
};

export default AdminSidebar;
