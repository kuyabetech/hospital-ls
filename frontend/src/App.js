import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/Layout/ProtectedRoute';
import ErrorBoundary from './components/UI/ErrorBoundary';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import HospitalDetails from './pages/HospitalDetails';
import SearchResults from './pages/SearchResults';
import UserProfile from './pages/UserProfile';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AddHospital from './pages/admin/AddHospital';
import EditHospital from './pages/admin/EditHospital';
import ManageUsers from './pages/admin/ManageUsers';
import Hospitals from './pages/admin/Hospitals';
import Analytics from './pages/admin/Analytics';
import Reviews from './pages/admin/Reviews';
import Notifications from './pages/admin/Notifications';
import Reports from './pages/admin/Reports';
import Settings from './pages/admin/Settings';

// Layout
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <ThemeProvider>
          <AuthProvider>
            <Router>
              <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 flex flex-col">
                <Navbar />
                <main className="pt-16 flex-1">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/hospitals/:id" element={<HospitalDetails />} />
                    <Route path="/search" element={<SearchResults />} />
                    <Route path="/contact" element={<Contact />} />
                    
                    {/* Protected Routes */}
                    <Route path="/profile" element={
                      <ProtectedRoute>
                        <UserProfile />
                      </ProtectedRoute>
                    } />
                    
                    {/* Admin Routes */}
                    <Route path="/admin" element={
                      <ProtectedRoute adminOnly={true}>
                        <AdminDashboard />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/add-hospital" element={
                      <ProtectedRoute adminOnly={true}>
                        <AddHospital />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/edit-hospital/:id" element={
                      <ProtectedRoute adminOnly={true}>
                        <EditHospital />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/users" element={
                      <ProtectedRoute adminOnly={true}>
                        <ManageUsers />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/hospitals" element={
                      <ProtectedRoute adminOnly={true}>
                        <Hospitals />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/analytics" element={
                      <ProtectedRoute adminOnly={true}>
                        <Analytics />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/reviews" element={
                      <ProtectedRoute adminOnly={true}>
                        <Reviews />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/notifications" element={
                      <ProtectedRoute adminOnly={true}>
                        <Notifications />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/reports" element={
                      <ProtectedRoute adminOnly={true}>
                        <Reports />
                      </ProtectedRoute>
                    } />
                    <Route path="/admin/settings" element={
                      <ProtectedRoute adminOnly={true}>
                        <Settings />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/404" element={<NotFound />} />
                    <Route path="*" element={<Navigate to="/404" replace />} />
                  </Routes>
                </main>
                <Footer />
              </div>
              <Toaster 
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: '#363636',
                    color: '#fff',
                  },
                }}
              />
            </Router>
          </AuthProvider>
        </ThemeProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
