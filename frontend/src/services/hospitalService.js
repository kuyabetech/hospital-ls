import api from './api';

// Get all hospitals
export const searchHospitals = async (params = {}) => {
  const response = await api.get('/hospitals', { params });
  return response.data;
};

// Get nearby hospitals
export const getNearbyHospitals = async (lat, lng, radius = 10) => {
  const response = await api.get('/hospitals/nearby', {
    params: { lat, lng, radius }
  });
  return response.data;
};

// Get hospital by ID
export const getHospitalById = async (id) => {
  const response = await api.get(`/hospitals/${id}`);
  return response.data;
};

// Create hospital (admin)
export const createHospital = async (hospitalData) => {
  const response = await api.post('/hospitals', hospitalData);
  return response.data;
};

// Update hospital (admin)
export const updateHospital = async (id, hospitalData) => {
  const response = await api.put(`/hospitals/${id}`, hospitalData);
  return response.data;
};

// Delete hospital (admin)
export const deleteHospital = async (id) => {
  const response = await api.delete(`/hospitals/${id}`);
  return response.data;
};

// Get all categories
export const getCategories = async () => {
  const response = await api.get('/categories');
  return response.data;
};
