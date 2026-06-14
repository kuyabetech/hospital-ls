import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import AdminLayout from '../../components/Admin/AdminLayout';
import { FaDownload, FaEye, FaTrash } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Reports = () => {
  const [reports, setReports] = useState([
    {
      id: 1,
      name: 'Monthly Activity Report',
      description: 'Comprehensive overview of user activities and system usage',
      type: 'PDF',
      size: '2.4 MB',
      createdDate: '2024-05-26',
      downloads: 145
    },
    {
      id: 2,
      name: 'Hospital Performance Analysis',
      description: 'Detailed analytics on hospital ratings, reviews, and engagement',
      type: 'PDF',
      size: '3.1 MB',
      createdDate: '2024-05-20',
      downloads: 89
    },
    {
      id: 3,
      name: 'User Demographics Report',
      description: 'User growth, geographical distribution, and engagement metrics',
      type: 'XLSX',
      size: '1.8 MB',
      createdDate: '2024-05-15',
      downloads: 56
    },
    {
      id: 4,
      name: 'System Uptime Report',
      description: 'API and database uptime statistics for the month',
      type: 'PDF',
      size: '0.9 MB',
      createdDate: '2024-05-10',
      downloads: 34
    },
    {
      id: 5,
      name: 'Security Audit Log',
      description: 'Login attempts, failed authentications, and security events',
      type: 'CSV',
      size: '5.2 MB',
      createdDate: '2024-05-05',
      downloads: 67
    }
  ]);

  const downloadReport = (id, name) => {
    setReports(reports.map(r => r.id === id ? { ...r, downloads: r.downloads + 1 } : r));
    toast.success(`Downloading ${name}...`);
  };

  const deleteReport = (id) => {
    setReports(reports.filter(r => r.id !== id));
    toast.success('Report deleted');
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'PDF': return 'text-red-600 bg-red-100 dark:bg-red-900';
      case 'XLSX': return 'text-green-600 bg-green-100 dark:bg-green-900';
      case 'CSV': return 'text-blue-600 bg-blue-100 dark:bg-blue-900';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700';
    }
  };

  return (
    <>
      <Helmet>
        <title>Reports - Admin Panel</title>
      </Helmet>
      <AdminLayout>
        <div className="p-6 md:p-8 max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Reports</h1>
              <p className="text-gray-600 dark:text-gray-400">Download and manage system reports</p>
            </div>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold">
              + Generate Report
            </button>
          </div>

          {/* Reports Table */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-100 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Report Name</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Type</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Size</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Created</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Downloads</th>
                    <th className="px-6 py-3 text-gray-900 dark:text-white font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-300 dark:divide-gray-700">
                  {reports.map((report) => (
                    <tr key={report.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">{report.name}</p>
                          <p className="text-xs text-gray-500 mt-1">{report.description}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(report.type)}`}>
                          {report.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{report.size}</td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                        {new Date(report.createdDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-400">{report.downloads}</td>
                      <td className="px-6 py-4 flex space-x-2">
                        <button
                          onClick={() => downloadReport(report.id, report.name)}
                          className="p-2 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900 rounded transition"
                          title="Download"
                        >
                          <FaDownload size={16} />
                        </button>
                        <button
                          className="p-2 text-green-600 hover:bg-green-100 dark:hover:bg-green-900 rounded transition"
                          title="Preview"
                        >
                          <FaEye size={16} />
                        </button>
                        <button
                          onClick={() => deleteReport(report.id)}
                          className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded transition"
                          title="Delete"
                        >
                          <FaTrash size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Report Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Total Reports</p>
              <p className="text-3xl font-bold text-blue-600">{reports.length}</p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Total Downloads</p>
              <p className="text-3xl font-bold text-green-600">
                {reports.reduce((sum, r) => sum + r.downloads, 0)}
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">Total Size</p>
              <p className="text-3xl font-bold text-purple-600">
                {(reports.reduce((sum, r) => sum + parseFloat(r.size), 0)).toFixed(1)} MB
              </p>
            </div>
          </div>
        </div>
      </AdminLayout>
    </>
  );
};

export default Reports;
