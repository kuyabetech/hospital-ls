import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import AdminLayout from '../../components/Admin/AdminLayout';
import { FaChartBar, FaCalendar } from 'react-icons/fa';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('month');

  const chartData = [
    { label: 'Hospital Searches', value: 1250, trend: '+15%' },
    { label: 'User Registrations', value: 89, trend: '+12%' },
    { label: 'Hospital Reviews', value: 234, trend: '+8%' },
    { label: 'Active Users', value: 456, trend: '+22%' },
  ];

  return (
    <>
      <Helmet>
        <title>Analytics - Admin Panel</title>
      </Helmet>
      <AdminLayout>
        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Analytics</h1>
            <p className="text-gray-600 dark:text-gray-400">Track system performance and user activity</p>
          </div>

          {/* Time Range Selector */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
            <div className="flex items-center space-x-4">
              <FaCalendar className="text-blue-600" />
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="week">Last Week</option>
                <option value="month">Last Month</option>
                <option value="quarter">Last Quarter</option>
                <option value="year">Last Year</option>
              </select>
            </div>
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {chartData.map((item, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{item.label}</h3>
                  <FaChartBar className="text-blue-600" size={18} />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{item.value}</p>
                <p className="text-sm text-green-600 font-semibold mt-2">{item.trend} vs last period</p>
              </div>
            ))}
          </div>

          {/* Detailed Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            {/* Daily Activity Chart */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Daily Activity</h3>
              <div className="h-64 flex items-end justify-between">
                {[65, 78, 90, 81, 56, 85, 73].map((value, idx) => (
                  <div key={idx} className="w-8 bg-blue-600 rounded-t" style={{ height: `${(value / 100) * 100}%` }} />
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-4">Mon - Sun</p>
            </div>

            {/* System Health */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">System Health</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600 dark:text-gray-400">Database</span>
                    <span className="text-green-600 font-semibold">98%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '98%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600 dark:text-gray-400">API Server</span>
                    <span className="text-green-600 font-semibold">99%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '99%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600 dark:text-gray-400">Frontend</span>
                    <span className="text-yellow-600 font-semibold">95%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '95%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </>
  );
};

export default Analytics;
