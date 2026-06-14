import api from './api';

// Get all users
export const getUsers = async (params = {}) => {
  const response = await api.get('/admin/users', { params });
  return response.data;
};

// Deactivate user
export const deactivateUser = async (userId) => {
  const response = await api.put(`/admin/users/${userId}/deactivate`);
  return response.data;
};

// Activate user
export const activateUser = async (userId) => {
  const response = await api.put(`/admin/users/${userId}/activate`);
  return response.data;
};

// Delete user
export const deleteUser = async (userId) => {
  const response = await api.delete(`/admin/users/${userId}`);
  return response.data;
};

// Get all hospitals (admin)
export const getHospitals = async (params = {}) => {
  const response = await api.get('/admin/hospitals', { params });
  return response.data;
};

// Get analytics data
export const getAnalytics = async () => {
  const response = await api.get('/admin/analytics');
  return response.data;
};

// Get reports
export const getReports = async (params = {}) => {
  const response = await api.get('/admin/reports', { params });
  return response.data;
};

// Get all reviews (admin)
export const getReviews = async (params = {}) => {
  const response = await api.get('/admin/reviews', { params });
  return response.data;
};

// Get pending reviews (admin)
export const getPendingReviews = async (params = {}) => {
  const response = await api.get('/admin/reviews/pending', { params });
  return response.data;
};

// Approve review (admin)
export const approveReview = async (reviewId) => {
  const response = await api.put(`/admin/reviews/${reviewId}/approve`);
  return response.data;
};

// Reject review (admin)
export const rejectReview = async (reviewId) => {
  const response = await api.put(`/admin/reviews/${reviewId}/reject`);
  return response.data;
};
