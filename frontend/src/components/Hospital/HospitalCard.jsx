import React from 'react';
import { FaStar, FaMapMarkerAlt, FaPhone, FaClock, FaAmbulance } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { calculateDistance } from '../../services/mapService';

const HospitalCard = ({ hospital, userLocation }) => {
  const distance = userLocation 
    ? calculateDistance(userLocation.lat, userLocation.lng, hospital.latitude, hospital.longitude)
    : null;

  const isEmergency = hospital.emergency_available;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Image Container */}
      <div className="relative h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
        <img
          src={hospital.primary_image || hospital.image_url || 'https://via.placeholder.com/400x300?text=Hospital'}
          alt={hospital.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        {isEmergency && (
          <div className="absolute top-3 right-3 bg-red-600 text-white px-3 py-1 rounded-full flex items-center space-x-1 text-sm font-semibold">
            <FaAmbulance /> <span>Emergency</span>
          </div>
        )}
      </div>

      {/* Content Container */}
      <div className="p-4">
        {/* Header */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 line-clamp-2">
            {hospital.name}
          </h3>
          {hospital.category_name && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {hospital.category_name}
            </p>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                size={16}
                className={i < Math.round(Number(hospital.rating) || 0) ? 'text-yellow-400' : 'text-gray-300'}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {hospital.rating ? (Number(hospital.rating) || 0).toFixed(1) : 'N/A'} ({hospital.total_reviews || 0})
          </span>
        </div>

        {/* Address */}
        <div className="flex items-start space-x-2 mb-3 text-sm text-gray-600 dark:text-gray-400">
          <FaMapMarkerAlt className="mt-0.5 text-blue-600 flex-shrink-0" />
          <span className="line-clamp-2">{hospital.address}</span>
        </div>

        {/* Distance */}
        {distance && (
          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-3">
            📍 {distance} km away
          </p>
        )}

        {/* Hours and Contact */}
        <div className="space-y-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
          {hospital.is_24_hours ? (
            <div className="flex items-center space-x-2">
              <FaClock /> <span>Open 24/7</span>
            </div>
          ) : (
            hospital.opening_time && (
              <div className="flex items-center space-x-2">
                <FaClock /> <span>{hospital.opening_time} - {hospital.closing_time}</span>
              </div>
            )
          )}
          {hospital.phone && (
            <div className="flex items-center space-x-2">
              <FaPhone /> <span>{hospital.phone}</span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <Link
            to={`/hospitals/${hospital.id}`}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-center font-semibold text-sm"
          >
            View Details
          </Link>
          {hospital.emergency_phone && (
            <a
              href={`tel:${hospital.emergency_phone}`}
              className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition text-center font-semibold text-sm"
            >
              Call Emergency
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default HospitalCard;
