import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FaStar, FaMapMarkerAlt, FaPhone, FaGlobe, FaClock, FaAmbulance, FaArrowRight } from 'react-icons/fa';
import { getHospitalById } from '../services/hospitalService';
import { addReview, getHospitalReviews } from '../services/reviewService';
import { useAuth } from '../context/AuthContext';
import { openDirections } from '../services/mapService';
import GoogleMap from '../components/Map/GoogleMap';
import Loader from '../components/UI/Loader';
import toast from 'react-hot-toast';

const HospitalDetails = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [hospital, setHospital] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const hospitalData = await getHospitalById(id);
        setHospital(hospitalData.hospital);
        setReviews(hospitalData.reviews || []);
      } catch (error) {
        toast.error('Failed to load hospital details');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please login to add a review');
      return;
    }

    setSubmittingReview(true);
    try {
      await addReview({
        hospital_id: parseInt(id),
        rating: parseInt(newReview.rating),
        comment: newReview.comment
      });
      toast.success('Review added successfully!');
      setNewReview({ rating: 5, comment: '' });
      // Refresh reviews
      const data = await getHospitalReviews(id);
      setReviews(data.reviews);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return <Loader />;
  if (!hospital) return <div className="pt-20 text-center text-gray-600 dark:text-gray-400">Hospital not found</div>;

  return (
    <>
      <Helmet>
        <title>{hospital.name} - Hospital Locator</title>
      </Helmet>
      <div className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Hero Image */}
        <div className="relative h-96 bg-gray-200 dark:bg-gray-800 overflow-hidden">
          <img
            src={hospital.image_url || 'https://via.placeholder.com/1200x400?text=Hospital'}
            alt={hospital.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black opacity-40"></div>
          <div className="absolute inset-0 flex items-end">
            <div className="w-full bg-gradient-to-t from-black to-transparent p-8 text-white">
              <h1 className="text-4xl font-bold mb-2">{hospital.name}</h1>
              <div className="flex items-center space-x-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} size={20} />
                  ))}
                </div>
                <span className="text-lg">{hospital.rating || 'N/A'} ({hospital.total_reviews || 0} reviews)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Quick Info */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {hospital.phone && (
                    <div className="flex items-center space-x-3">
                      <FaPhone className="text-blue-600 text-xl" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{hospital.phone}</p>
                      </div>
                    </div>
                  )}
                  {hospital.email && (
                    <div className="flex items-center space-x-3">
                      <FaGlobe className="text-blue-600 text-xl" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{hospital.email}</p>
                      </div>
                    </div>
                  )}
                  {hospital.is_24_hours ? (
                    <div className="flex items-center space-x-3">
                      <FaClock className="text-blue-600 text-xl" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Hours</p>
                        <p className="font-semibold text-green-600">Open 24/7</p>
                      </div>
                    </div>
                  ) : (
                    hospital.opening_time && (
                      <div className="flex items-center space-x-3">
                        <FaClock className="text-blue-600 text-xl" />
                        <div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Hours</p>
                          <p className="font-semibold text-gray-900 dark:text-white">{hospital.opening_time} - {hospital.closing_time}</p>
                        </div>
                      </div>
                    )
                  )}
                  {hospital.emergency_available && (
                    <div className="flex items-center space-x-3">
                      <FaAmbulance className="text-red-600 text-xl" />
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Emergency</p>
                        <p className="font-semibold text-red-600">{hospital.emergency_phone || 'Available'}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Tabs */}
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg mb-6">
                <div className="flex border-b border-gray-300 dark:border-gray-700">
                  {['details', 'map', 'reviews'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-4 px-6 text-center font-semibold transition ${
                        activeTab === tab
                          ? 'border-b-2 border-blue-600 text-blue-600'
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
                      }`}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>

                <div className="p-6">
                  {activeTab === 'details' && (
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">About</h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-6">{hospital.description}</p>
                      
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Address</h4>
                      <div className="flex items-start space-x-3 mb-6">
                        <FaMapMarkerAlt className="text-blue-600 text-xl mt-1" />
                        <p className="text-gray-600 dark:text-gray-400">{hospital.address}</p>
                      </div>

                      <button
                        onClick={() => openDirections(hospital.latitude, hospital.longitude)}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center space-x-2"
                      >
                        <span>Get Directions</span>
                        <FaArrowRight />
                      </button>
                    </div>
                  )}

                  {activeTab === 'map' && (
                    <GoogleMap
                      hospitals={[hospital]}
                      center={{ lat: parseFloat(hospital.latitude), lng: parseFloat(hospital.longitude) }}
                    />
                  )}

                  {activeTab === 'reviews' && (
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Reviews</h3>
                      <div className="space-y-4">
                        {reviews.map((review) => (
                          <div key={review.id} className="border border-gray-300 dark:border-gray-700 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center space-x-2">
                                <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
                                  {review.full_name?.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                  <p className="font-semibold text-gray-900 dark:text-white">{review.full_name}</p>
                                  <p className="text-sm text-gray-600 dark:text-gray-400">{review.username}</p>
                                </div>
                              </div>
                              <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                  <FaStar key={i} size={16} className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'} />
                                ))}
                              </div>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400">{review.comment}</p>
                          </div>
                        ))}
                      </div>

                      {/* Add Review Form */}
                      {isAuthenticated && (
                        <form onSubmit={handleAddReview} className="mt-8 p-6 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Add Your Review</h4>
                          <div className="mb-4">
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                              Rating
                            </label>
                            <select
                              value={newReview.rating}
                              onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
                              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                            >
                              {[1, 2, 3, 4, 5].map((n) => (
                                <option key={n} value={n}>{n} Star{n > 1 ? 's' : ''}</option>
                              ))}
                            </select>
                          </div>
                          <div className="mb-4">
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                              Comment
                            </label>
                            <textarea
                              value={newReview.comment}
                              onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                              required
                              rows="4"
                              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                              placeholder="Share your experience..."
                            ></textarea>
                          </div>
                          <button
                            type="submit"
                            disabled={submittingReview}
                            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold disabled:bg-gray-400"
                          >
                            {submittingReview ? 'Submitting...' : 'Submit Review'}
                          </button>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 sticky top-24">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  {hospital.phone && (
                    <a
                      href={`tel:${hospital.phone}`}
                      className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition text-center font-semibold flex items-center justify-center space-x-2"
                    >
                      <FaPhone /> <span>Call Hospital</span>
                    </a>
                  )}
                  {hospital.emergency_phone && (
                    <a
                      href={`tel:${hospital.emergency_phone}`}
                      className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition text-center font-semibold flex items-center justify-center space-x-2"
                    >
                      <FaAmbulance /> <span>Emergency Call</span>
                    </a>
                  )}
                  <button
                    onClick={() => openDirections(hospital.latitude, hospital.longitude)}
                    className="w-full border-2 border-blue-600 text-blue-600 py-3 rounded-lg hover:bg-blue-50 dark:hover:bg-gray-700 transition text-center font-semibold"
                  >
                    Get Directions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HospitalDetails;
