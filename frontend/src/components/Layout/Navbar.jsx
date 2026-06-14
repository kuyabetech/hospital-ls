import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes, FaMoon, FaSun, FaSignOutAlt, FaUser } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, logout, isAdmin } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white dark:bg-gray-800 shadow-lg z-50 transition-colors duration-200">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 font-bold text-xl text-blue-600 dark:text-blue-400 hover:text-blue-700">
            <span>🏥</span>
            <span>Hospital Locator</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition">
              Home
            </Link>
            <Link to="/search" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition">
              Search
            </Link>
            <Link to="/contact" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition">
              Contact
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                {isAdmin && (
                  <Link to="/admin" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition">
                    Admin
                  </Link>
                )}
                <div className="relative group">
                  <button className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-blue-600">
                    <FaUser />
                    <span className="max-w-xs truncate">{user?.full_name || user?.username}</span>
                  </button>
                  <div className="hidden group-hover:block absolute right-0 mt-2 w-48 bg-white dark:bg-gray-700 rounded-lg shadow-xl">
                    <Link to="/profile" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600">
                      <FaUser className="inline mr-2" /> Profile
                    </Link>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600">
                      <FaSignOutAlt className="inline mr-2" /> Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-x-3">
                <Link to="/login" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 transition">
                  Login
                </Link>
                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Register
                </Link>
              </div>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-yellow-400 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
              aria-label="Toggle theme"
            >
              {isDark ? <FaSun /> : <FaMoon />}
            </button>
          </div>

          {/* Mobile Menu Button and Theme Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-yellow-400"
            >
              {isDark ? <FaSun /> : <FaMoon />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-700 dark:text-gray-300"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white dark:bg-gray-800 border-t dark:border-gray-700">
            <div className="flex flex-col space-y-2 p-4">
              <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 py-2" onClick={() => setIsOpen(false)}>
                Home
              </Link>
              <Link to="/search" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 py-2" onClick={() => setIsOpen(false)}>
                Search
              </Link>
              <Link to="/contact" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 py-2" onClick={() => setIsOpen(false)}>
                Contact
              </Link>

              {isAuthenticated ? (
                <>
                  {isAdmin && (
                    <Link to="/admin" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 py-2" onClick={() => setIsOpen(false)}>
                      Admin Dashboard
                    </Link>
                  )}
                  <Link to="/profile" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 py-2" onClick={() => setIsOpen(false)}>
                    Profile
                  </Link>
                  <button onClick={handleLogout} className="text-left text-gray-700 dark:text-gray-300 hover:text-blue-600 py-2">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 py-2" onClick={() => setIsOpen(false)}>
                    Login
                  </Link>
                  <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 inline-block" onClick={() => setIsOpen(false)}>
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
