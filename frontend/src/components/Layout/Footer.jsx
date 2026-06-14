import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-black text-white mt-20">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Hospital Locator</h3>
            <p className="text-gray-400 mb-4">
              Find nearby hospitals and healthcare facilities with ease.
            </p>
            <div className="flex space-x-4">
              <a href="javascript:void(0)" className="text-blue-400 hover:text-blue-300 transition">
                <FaFacebook size={20} />
              </a>
              <a href="javascript:void(0)" className="text-blue-400 hover:text-blue-300 transition">
                <FaTwitter size={20} />
              </a>
              <a href="javascript:void(0)" className="text-blue-400 hover:text-blue-300 transition">
                <FaInstagram size={20} />
              </a>
              <a href="javascript:void(0)" className="text-blue-400 hover:text-blue-300 transition">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-white transition">Home</a></li>
              <li><a href="/search" className="text-gray-400 hover:text-white transition">Search</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-white transition">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">About Us</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="javascript:void(0)" className="text-gray-400 hover:text-white transition">Emergency Services</a></li>
              <li><a href="javascript:void(0)" className="text-gray-400 hover:text-white transition">Hospital Finder</a></li>
              <li><a href="javascript:void(0)" className="text-gray-400 hover:text-white transition">Doctor Search</a></li>
              <li><a href="javascript:void(0)" className="text-gray-400 hover:text-white transition">Reviews</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-gray-400">
                <FaPhone /> <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <FaEnvelope /> <span>support@hospitallocator.com</span>
              </div>
              <div className="flex items-start space-x-2 text-gray-400">
                <FaMapMarkerAlt className="mt-1" />
                <span>123 Healthcare Ave, Medical City, MC 12345</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {currentYear} Hospital Locator. All rights reserved.
            </p>
            <div className="flex space-x-6 text-gray-400 text-sm">
              <a href="javascript:void(0)" className="hover:text-white transition">Privacy Policy</a>
              <a href="javascript:void(0)" className="hover:text-white transition">Terms of Service</a>
              <a href="javascript:void(0)" className="hover:text-white transition">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
