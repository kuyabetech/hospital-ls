import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import AdminLayout from '../../components/Admin/AdminLayout';
import { FaBell, FaTrash, FaCheck, FaExclamationTriangle, FaInfoCircle } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'success',
      title: 'New Hospital Added',
      message: 'City Central Hospital has been successfully added to the system',
      time: '2 hours ago',
      read: false,
      icon: FaCheck
    },
    {
      id: 2,
      type: 'warning',
      title: 'Pending Reviews',
      message: 'There are 5 pending reviews awaiting moderation',
      time: '4 hours ago',
      read: false,
      icon: FaExclamationTriangle
    },
    {
      id: 3,
      type: 'info',
      title: 'System Update',
      message: 'System maintenance scheduled for tonight at 2 AM',
      time: '1 day ago',
      read: true,
      icon: FaInfoCircle
    },
    {
      id: 4,
      type: 'warning',
      title: 'High API Usage',
      message: 'API usage is at 85% of monthly limit',
      time: '2 days ago',
      read: true,
      icon: FaExclamationTriangle
    }
  ]);

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
    toast.success('Notification deleted');
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'success': return 'bg-green-100 dark:bg-green-900 border-green-300 dark:border-green-700';
      case 'warning': return 'bg-yellow-100 dark:bg-yellow-900 border-yellow-300 dark:border-yellow-700';
      case 'error': return 'bg-red-100 dark:bg-red-900 border-red-300 dark:border-red-700';
      case 'info': return 'bg-blue-100 dark:bg-blue-900 border-blue-300 dark:border-blue-700';
      default: return 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      <Helmet>
        <title>Notifications - Admin Panel</title>
      </Helmet>
      <AdminLayout>
        <div className="p-6 md:p-8 max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Notifications</h1>
            <p className="text-gray-600 dark:text-gray-400">
              {unreadCount} unread {unreadCount === 1 ? 'notification' : 'notifications'}
            </p>
          </div>

          {/* Mark all as read */}
          {unreadCount > 0 && (
            <button className="mb-6 text-blue-600 hover:text-blue-700 font-semibold">
              Mark all as read
            </button>
          )}

          {/* Notifications List */}
          <div className="space-y-4">
            {notifications.length === 0 ? (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-12 text-center">
                <FaBell size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No notifications</p>
              </div>
            ) : (
              notifications.map((notif) => {
                const Icon = notif.icon;
                return (
                  <div
                    key={notif.id}
                    className={`border-l-4 rounded-lg p-4 flex items-start justify-between transition ${
                      notif.read
                        ? 'bg-gray-50 dark:bg-gray-800 border-gray-300'
                        : `${getTypeColor(notif.type)} border-l-4`
                    }`}
                  >
                    <div className="flex items-start space-x-4 flex-1">
                      <Icon className={`mt-1 text-lg flex-shrink-0 ${
                        notif.type === 'success' ? 'text-green-600' :
                        notif.type === 'warning' ? 'text-yellow-600' :
                        notif.type === 'error' ? 'text-red-600' :
                        'text-blue-600'
                      }`} />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {notif.title}
                          {!notif.read && <span className="ml-2 inline-block w-2 h-2 bg-blue-600 rounded-full" />}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{notif.message}</p>
                        <p className="text-xs text-gray-500 mt-2">{notif.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 ml-4">
                      {!notif.read && (
                        <button
                          onClick={() => markAsRead(notif.id)}
                          className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded transition"
                          title="Mark as read"
                        >
                          <FaCheck size={16} className="text-gray-600 dark:text-gray-400" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotification(notif.id)}
                        className="p-2 hover:bg-red-100 dark:hover:bg-red-900 rounded transition"
                        title="Delete"
                      >
                        <FaTrash size={16} className="text-red-600" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </AdminLayout>
    </>
  );
};

export default Notifications;
