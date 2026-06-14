import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { FaUser, FaEdit, FaSignOutAlt, FaStar } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { getUserReviews } from '../services/reviewService';
import { updateProfile } from '../services/authService';
import toast from 'react-hot-toast';

const UserProfile = () => {
  const { user, updateUser, logout } = useAuth();
  const [userReviews, setUserReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    full_name: user?.full_name || '',
    phone: user?.phone || '',
    profile_image: user?.profile_image || ''
  });

  useEffect(() => {
    fetchUserReviews();
  }, []);

  const fetchUserReviews = async () => {
    setLoading(true);
    try {
      const response = await getUserReviews();
      setUserReviews(response.reviews || []);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await updateProfile(formData);
      updateUser(response.user);
      toast.success('Profile updated successfully!');
      setEditing(false);
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      window.location.href = '/';
    }
  };

  return (
    <>
      <Helmet>
        <title>My Profile - Hospital Locator</title>
      </Helmet>
      <div className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
                <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-4">
                  <FaUser size={48} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{user?.full_name}</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">@{user?.username}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                  Joined {new Date(user?.created_at).toLocaleDateString()}
                </p>
                <button
                  onClick={() => setEditing(!editing)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold mb-3 flex items-center justify-center space-x-2"
                >
                  <FaEdit /> <span>{editing ? 'Cancel' : 'Edit Profile'}</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full border-2 border-red-600 text-red-600 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-gray-700 transition font-semibold flex items-center justify-center space-x-2"
                >
                  <FaSignOutAlt /> <span>Logout</span>
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              {editing ? (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Edit Profile</h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email (Read-only)
                      </label>
                      <input
                        type="email"
                        value={user?.email}
                        disabled
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="full_name"
                        value={formData.full_name}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
                    >
                      Save Changes
                    </button>
                  </form>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Profile Info */}
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Profile Information</h2>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">{user?.email}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white">{user?.phone || 'Not provided'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Account Type</p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white capitalize">
                          {user?.user_type || 'User'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* My Reviews */}
                  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">My Reviews</h2>
                    {loading ? (
                      <p className="text-gray-600 dark:text-gray-400">Loading reviews...</p>
                    ) : userReviews.length === 0 ? (
                      <p className="text-gray-600 dark:text-gray-400">You haven't written any reviews yet.</p>
                    ) : (
                      <div className="space-y-4">
                        {userReviews.map((review) => (
                          <div key={review.id} className="border border-gray-300 dark:border-gray-700 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-semibold text-gray-900 dark:text-white">{review.hospital_name}</h3>
                              <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                  <FaStar
                                    key={i}
                                    size={16}
                                    className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">{review.comment}</p>
                            <p className="text-xs text-gray-500">
                              {new Date(review.created_at).toLocaleDateString()}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserProfile;
