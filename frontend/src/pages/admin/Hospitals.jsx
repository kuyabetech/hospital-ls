import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash, FaSearch } from 'react-icons/fa';
import { searchHospitals } from '../../services/hospitalService';
import AdminLayout from '../../components/Admin/AdminLayout';
import Loader from '../../components/UI/Loader';
import toast from 'react-hot-toast';

const Hospitals = () => {
  const [loading, setLoading] = useState(true);
  const [hospitalsData, setHospitalsData] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredHospitals, setFilteredHospitals] = useState([]);

  const fetchHospitals = async () => {
    setLoading(true);
    try {
      const response = await searchHospitals({ limit: 1000 });
      setHospitalsData(response.hospitals || []);
      setFilteredHospitals(response.hospitals || []);
    } catch (error) {
      console.error('Error fetching hospitals:', error);
      toast.error('Failed to fetch hospitals');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHospitals();
  }, []);

  const handleSearch = (term) => {
    setSearchTerm(term);
    const filtered = hospitalsData.filter(h =>
      h.name.toLowerCase().includes(term.toLowerCase()) ||
      h.category_name?.toLowerCase().includes(term.toLowerCase()) ||
      h.address?.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredHospitals(filtered);
  };

  const deleteHospital = (id) => {
    if (!window.confirm('Are you sure you want to delete this hospital?')) {
      return;
    }
    // TODO: Call API to delete hospital
    setHospitalsData(hospitalsData.filter(h => h.id !== id));
    setFilteredHospitals(filteredHospitals.filter(h => h.id !== id));
    toast.success('Hospital deleted successfully!');
  };

  if (loading) return <Loader />;

  return (
    <>
      <Helmet>
        <title>Manage Hospitals - Admin Panel</title>
      </Helmet>
      <AdminLayout>
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Hospitals</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage all hospitals in the system</p>
            </div>
            <Link
              to="/admin/add-hospital"
              className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              <FaPlus size={16} />
              <span>Add Hospital</span>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="mb-6 relative">
            <FaSearch className="absolute left-4 top-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search hospitals by name, category, or address..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Hospitals Table */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Hospital Name</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Category</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Address</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Rating</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Reviews</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Emergency</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-300 dark:divide-gray-700">
                  {filteredHospitals.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="px-6 py-8 text-center text-gray-600 dark:text-gray-400">
                        {searchTerm ? 'No hospitals found matching your search' : 'No hospitals found'}
                      </td>
                    </tr>
                  ) : (
                    filteredHospitals.map((hospital) => (
                      <tr key={hospital.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                        <td className="px-6 py-4">
                          <p className="font-semibold text-gray-900 dark:text-white">{hospital.name}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs font-semibold">
                            {hospital.category_name || 'N/A'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-xs max-w-xs truncate">
                          {hospital.address || 'N/A'}
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-yellow-500 font-semibold">⭐ {(Number(hospital.rating) || 0).toFixed(1)}</span>
                        </td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                          <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm">
                            {hospital.total_reviews || 0}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {hospital.emergency_available ? (
                            <span className="px-3 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-full text-xs font-semibold">
                              ✓ Yes
                            </span>
                          ) : (
                            <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-xs font-semibold">
                              ✗ No
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 flex items-center space-x-3">
                          <Link
                            to={`/admin/edit-hospital/${hospital.id}`}
                            className="p-2 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-lg transition"
                            title="Edit"
                          >
                            <FaEdit size={16} />
                          </Link>
                          <button
                            onClick={() => deleteHospital(hospital.id)}
                            className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition"
                            title="Delete"
                          >
                            <FaTrash size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer Stats */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Total Hospitals</p>
              <p className="text-2xl font-bold text-blue-600">{hospitalsData.length}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4">
              <p className="text-gray-600 dark:text-gray-400 text-sm">With Emergency Services</p>
              <p className="text-2xl font-bold text-red-600">
                {hospitalsData.filter(h => h.emergency_available).length}
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Average Rating</p>
              <p className="text-2xl font-bold text-yellow-600">
                {hospitalsData.length > 0
                  ? (
                      hospitalsData.reduce((sum, h) => sum + (Number(h.rating) || 0), 0) /
                      hospitalsData.length
                    ).toFixed(1)
                  : 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </AdminLayout>
    </>
  );
};

export default Hospitals;
