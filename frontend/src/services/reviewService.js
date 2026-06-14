import api from './api';

// Get hospital reviews
export const getHospitalReviews = async (hospitalId) => {
  const response = await api.get(`/reviews/hospital/${hospitalId}`);
  return response.data;
};

// Add review
export const addReview = async (reviewData) => {
  const response = await api.post('/reviews', reviewData);
  return response.data;
};

// Get user reviews
export const getUserReviews = async () => {
  const response = await api.get('/reviews/user/me');
  return response.data;
};
