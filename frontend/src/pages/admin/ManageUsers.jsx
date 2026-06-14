import { useState, useCallback, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { FaToggleOn, FaToggleOff, FaTrash } from 'react-icons/fa';
import Loader from '../../components/UI/Loader';
import AdminLayout from '../../components/Admin/AdminLayout';
import toast from 'react-hot-toast';
import { getUsers, deactivateUser, activateUser, deleteUser as deleteUserAPI } from '../../services/adminService';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter !== 'all') {
        params.filter = filter;
      }
      const response = await getUsers(params);
      setUsers(response.users || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const toggleUserStatus = async (userId, currentStatus) => {
    try {
      if (currentStatus) {
        await deactivateUser(userId);
        toast.success('User deactivated successfully');
      } else {
        await activateUser(userId);
        toast.success('User activated successfully');
      }
      // Update local state
      setUsers(users.map(u => 
        u.id === userId ? { ...u, is_active: !u.is_active } : u
      ));
    } catch (error) {
      console.error('Error toggling user status:', error);
      toast.error('Failed to update user status');
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      return;
    }

    try {
      await deleteUserAPI(userId);
      toast.success('User deleted successfully');
      setUsers(users.filter(u => u.id !== userId));
    } catch (error) {
      console.error('Error deleting user:', error);
      toast.error('Failed to delete user');
    }
  };

  if (loading) return <Loader />;

  return (
    <>
      <Helmet>
        <title>Manage Users - Hospital Locator</title>
      </Helmet>
      <AdminLayout>
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Users Management</h1>
            <p className="text-gray-600 dark:text-gray-400">View and manage user accounts</p>
          </div>
          {/* Filters */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Filters</h3>
            <div className="flex flex-wrap gap-2">
              {['all', 'active', 'inactive', 'admin'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    filter === f
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300'
                  }`}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Users Table */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Name</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Email</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Phone</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Type</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Status</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Joined</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-300 dark:divide-gray-700">
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="px-6 py-4 text-center text-gray-600 dark:text-gray-400">
                        No users found
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white">{user.full_name}</p>
                            <p className="text-xs text-gray-500">@{user.username}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{user.email}</td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{user.phone || 'N/A'}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            user.user_type === 'admin'
                              ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                              : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                          }`}>
                            {user.user_type === 'admin' ? '👤 Admin' : '👤 User'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            user.is_active
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                              : 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                          }`}>
                            {user.is_active ? '✓ Active' : '✗ Inactive'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-xs">
                          {new Date(user.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 flex space-x-2">
                          <button
                            onClick={() => toggleUserStatus(user.id, user.is_active)}
                            className={`p-2 rounded transition ${
                              user.is_active
                                ? 'text-yellow-600 hover:bg-yellow-100 dark:hover:bg-yellow-900'
                                : 'text-green-600 hover:bg-green-100 dark:hover:bg-green-900'
                            }`}
                            title={user.is_active ? 'Deactivate' : 'Activate'}
                          >
                            {user.is_active ? <FaToggleOn size={18} /> : <FaToggleOff size={18} />}
                          </button>
                          <button
                            onClick={() => deleteUser(user.id)}
                            className="p-2 text-red-600 rounded hover:bg-red-100 dark:hover:bg-red-900 transition"
                            title="Delete user"
                          >
                            <FaTrash size={18} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Total Users</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{users.length}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Active Users</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{users.filter(u => u.is_active).length}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Admin Users</p>
              <p className="text-3xl font-bold text-red-600 mt-2">{users.filter(u => u.user_type === 'admin').length}</p>
            </div>
          </div>
        </div>
      </AdminLayout>
    </>
  );
};

export default ManageUsers;
