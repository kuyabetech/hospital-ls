import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import AdminLayout from '../../components/Admin/AdminLayout';
import { FaCheck, FaTimes, FaTrash, FaFlag } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Reviews = () => {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      userName: 'John Doe',
      hospitalName: 'City Central Hospital',
      rating: 5,
      comment: 'Excellent service and very friendly staff. Highly recommended!',
      status: 'pending',
      createdDate: '2024-05-26',
      flagged: false
    },
    {
      id: 2,
      userName: 'Jane Smith',
      hospitalName: 'Green Valley Clinic',
      rating: 4,
      comment: 'Good medical care but waiting time was a bit long.',
      status: 'approved',
      createdDate: '2024-05-25',
      flagged: false
    },
    {
      id: 3,
      userName: 'Mike Johnson',
      hospitalName: 'St. Mary Medical Center',
      rating: 2,
      comment: 'Poor management and rude behavior from staff members.',
      status: 'pending',
      createdDate: '2024-05-24',
      flagged: true
    },
    {
      id: 4,
      userName: 'Sarah Williams',
      hospitalName: 'City Central Hospital',
      rating: 5,
      comment: 'Very professional doctors and clean facilities. Very satisfied.',
      status: 'rejected',
      createdDate: '2024-05-23',
      flagged: false
    }
  ]);

  const [filter, setFilter] = useState('all');

  const approveReview = (id) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, status: 'approved' } : r));
    toast.success('Review approved!');
  };

  const rejectReview = (id) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, status: 'rejected' } : r));
    toast.success('Review rejected!');
  };

  const deleteReview = (id) => {
    setReviews(reviews.filter(r => r.id !== id));
    toast.success('Review deleted!');
  };

  const toggleFlag = (id) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, flagged: !r.flagged } : r));
  };

  const filteredReviews = reviews.filter(r => {
    if (filter === 'all') return true;
    if (filter === 'pending') return r.status === 'pending';
    if (filter === 'flagged') return r.flagged;
    return true;
  });

  const pendingCount = reviews.filter(r => r.status === 'pending').length;
  const approvedCount = reviews.filter(r => r.status === 'approved').length;
  const flaggedCount = reviews.filter(r => r.flagged).length;

  const getRatingStars = (rating) => {
    return '⭐'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
      case 'approved': return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
      case 'rejected': return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200';
      default: return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
    }
  };

  return (
    <>
      <Helmet>
        <title>Review Moderation - Admin Panel</title>
      </Helmet>
      <AdminLayout>
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Review Moderation</h1>
            <p className="text-gray-600 dark:text-gray-400">Review and moderate user reviews</p>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Total Reviews</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{reviews.length}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">{pendingCount}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Approved</p>
              <p className="text-2xl font-bold text-green-600">{approvedCount}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4">
              <p className="text-gray-600 dark:text-gray-400 text-sm">Flagged</p>
              <p className="text-2xl font-bold text-red-600">{flaggedCount}</p>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 mb-6">
            <div className="flex space-x-2 flex-wrap">
              {['all', 'pending', 'flagged'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    filter === f
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300'
                  }`}
                >
                  {f === 'all' ? 'All Reviews' : f === 'pending' ? 'Pending' : 'Flagged'}
                </button>
              ))}
            </div>
          </div>

          {/* Reviews List */}
          <div className="space-y-4">
            {filteredReviews.length === 0 ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-12 text-center">
                <p className="text-gray-600 dark:text-gray-400">No reviews found</p>
              </div>
            ) : (
              filteredReviews.map((review) => (
                <div
                  key={review.id}
                  className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-l-4 ${
                    review.flagged
                      ? 'border-red-600'
                      : review.status === 'approved'
                      ? 'border-green-600'
                      : 'border-yellow-600'
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-bold text-gray-900 dark:text-white">{review.userName}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(review.status)}`}>
                          {review.status.charAt(0).toUpperCase() + review.status.slice(1)}
                        </span>
                        {review.flagged && (
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200">
                            🚩 Flagged
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Hospital: {review.hospitalName}
                      </p>
                    </div>
                    <p className="text-xs text-gray-500">{review.createdDate}</p>
                  </div>

                  <div className="mb-4">
                    <p className="text-lg mb-2">{getRatingStars(review.rating)}</p>
                    <p className="text-gray-700 dark:text-gray-300">{review.comment}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => toggleFlag(review.id)}
                      className={`p-2 rounded transition ${
                        review.flagged
                          ? 'text-red-600 bg-red-100 dark:bg-red-900'
                          : 'text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                      title="Flag for review"
                    >
                      <FaFlag size={16} />
                    </button>

                    <div className="flex space-x-2">
                      {review.status === 'pending' && (
                        <>
                          <button
                            onClick={() => approveReview(review.id)}
                            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
                          >
                            <FaCheck size={16} />
                            <span>Approve</span>
                          </button>
                          <button
                            onClick={() => rejectReview(review.id)}
                            className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-semibold"
                          >
                            <FaTimes size={16} />
                            <span>Reject</span>
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => deleteReview(review.id)}
                        className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded transition"
                        title="Delete review"
                      >
                        <FaTrash size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </AdminLayout>
    </>
  );
};

export default Reviews;
