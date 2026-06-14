export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
export const GOOGLE_MAPS_KEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

export const HOSPITAL_CATEGORIES = [
  'General Hospital',
  'Specialty Clinic',
  'Emergency Center',
  'Pediatrics',
  'Cardiology',
  'Orthopedics',
  'Maternity',
  'Mental Health'
];

export const RATINGS = [
  { label: '5 Stars', value: 5 },
  { label: '4 Stars', value: 4 },
  { label: '3 Stars', value: 3 },
  { label: '2 Stars', value: 2 },
  { label: '1 Star', value: 1 }
];
