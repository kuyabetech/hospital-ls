import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { FaUsers, FaBuilding, FaStar, FaComments, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { searchHospitals } from '../../services/hospitalService';
import Loader from '../../components/UI/Loader';
import AdminLayout from '../../components/Admin/AdminLayout';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    hospitals: 0,
    users: 0,
    reviews: 0,
    avgRating: 0
  });
  const [hospitalsData, setHospitalsData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const hospitalsResponse = await searchHospitals({ limit: 1000 });
      setHospitalsData(hospitalsResponse.hospitals || []);
      
      const totalReviews = hospitalsResponse.hospitals?.reduce((sum, h) => sum + (h.total_reviews || 0), 0) || 0;
      const avgRating = hospitalsResponse.hospitals && hospitalsResponse.hospitals.length > 0
        ? hospitalsResponse.hospitals.reduce((sum, h) => sum + (Number(h.rating) || 0), 0) / hospitalsResponse.hospitals.length
        : 0;

      setStats({
        hospitals: hospitalsResponse.pagination?.total || 0,
        users: 5, // Placeholder - would need API
        reviews: totalReviews,
        avgRating: avgRating
      });
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  const statCards = [
    { icon: FaBuilding, label: 'Hospitals', value: stats.hospitals, color: 'blue' },
    { icon: FaUsers, label: 'Users', value: stats.users, color: 'green' },
    { icon: FaComments, label: 'Reviews', value: stats.reviews, color: 'purple' },
    { icon: FaStar, label: 'Avg Rating', value: `${(Number(stats.avgRating) || 0).toFixed(1)}/5`, color: 'yellow' }
  ];

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Hospital Locator</title>
      </Helmet>
      <AdminLayout>
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Welcome to your admin dashboard</p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">{stat.label}</p>
                      <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900 flex items-center justify-center`}>
                      <Icon className={`text-2xl text-${stat.color}-600`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Link to="/admin/add-hospital" className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-lg shadow-lg p-6 hover:shadow-xl transition group">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold mb-1">Add Hospital</h3>
                  <p className="text-blue-100 text-sm">Create a new hospital</p>
                </div>
                <FaArrowRight className="group-hover:translate-x-1 transition" size={24} />
              </div>
            </Link>

            <Link to="/admin/users" className="bg-gradient-to-br from-green-600 to-green-700 text-white rounded-lg shadow-lg p-6 hover:shadow-xl transition group">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold mb-1">Manage Users</h3>
                  <p className="text-green-100 text-sm">Control user accounts</p>
                </div>
                <FaArrowRight className="group-hover:translate-x-1 transition" size={24} />
              </div>
            </Link>

            <Link to="/admin/reviews" className="bg-gradient-to-br from-purple-600 to-purple-700 text-white rounded-lg shadow-lg p-6 hover:shadow-xl transition group">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold mb-1">Review Moderation</h3>
                  <p className="text-purple-100 text-sm">Approve pending reviews</p>
                </div>
                <FaArrowRight className="group-hover:translate-x-1 transition" size={24} />
              </div>
            </Link>
          </div>

          {/* Recent Hospitals */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Recent Hospitals</h3>
              <Link to="/admin/hospitals" className="text-blue-600 hover:text-blue-700 font-semibold flex items-center space-x-1">
                <span>View All</span>
                <FaArrowRight size={14} />
              </Link>
            </div>

            {hospitalsData.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400">No hospitals found</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-100 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Name</th>
                      <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Category</th>
                      <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Rating</th>
                      <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Reviews</th>
                      <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-300 dark:divide-gray-700">
                    {hospitalsData.slice(0, 5).map((hospital) => (
                      <tr key={hospital.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">{hospital.name}</td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{hospital.category_name || 'N/A'}</td>
                        <td className="px-6 py-4">
                          <span className="text-yellow-500">⭐ {(Number(hospital.rating) || 0).toFixed(1)}</span>
                        </td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{hospital.total_reviews || 0}</td>
                        <td className="px-6 py-4 flex space-x-2">
                          <Link to={`/admin/edit-hospital/${hospital.id}`} className="text-blue-600 hover:text-blue-800 font-semibold">
                            Edit
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </AdminLayout>
    </>
  );
};

export default AdminDashboard;

