import React, { useState, useEffect } from 'react';
import { FaFilter, FaTimes } from 'react-icons/fa';
import { getCategories } from '../../services/hospitalService';

const HospitalFilters = ({ onFilterChange, filters }) => {
  const [categories, setCategories] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data.categories);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center space-x-2">
          <FaFilter /> <span>Filters</span>
        </h3>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden text-gray-600 dark:text-gray-400"
        >
          {showFilters ? <FaTimes /> : <FaFilter />}
        </button>
      </div>

      <div className={`space-y-4 ${showFilters ? 'block' : 'hidden'} md:block`}>
        {/* Category Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Category
          </label>
          <select
            value={filters.category || ''}
            onChange={(e) => onFilterChange({ ...filters, category: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.icon_class} {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Emergency Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Services
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters.emergency === 'true'}
              onChange={(e) => onFilterChange({ ...filters, emergency: e.target.checked ? 'true' : '' })}
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">Emergency Available</span>
          </label>
        </div>

        {/* Sorting */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Sort By
          </label>
          <select
            value={filters.sortBy || ''}
            onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Rating (Highest)</option>
            <option value="distance">Distance (Nearest)</option>
            <option value="name">Name (A-Z)</option>
            <option value="reviews">Most Reviewed</option>
          </select>
        </div>

        {/* Clear Filters */}
        {(filters.category || filters.emergency || filters.sortBy) && (
          <button
            onClick={() => onFilterChange({ category: '', emergency: '', sortBy: '' })}
            className="w-full bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition font-semibold text-sm"
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
};

export default HospitalFilters;
