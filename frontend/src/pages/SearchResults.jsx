import { useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FaSearch } from 'react-icons/fa';
import { searchHospitals } from '../services/hospitalService';
import HospitalCard from '../components/Hospital/HospitalCard';
import HospitalFilters from '../components/Hospital/HospitalFilters';
import Loader from '../components/UI/Loader';
import toast from 'react-hot-toast';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    search: searchParams.get('q') || '',
    category: '',
    emergency: '',
    sortBy: ''
  });
  const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0, pages: 1 });

  const fetchHospitals = useCallback(async () => {
    setLoading(true);
    try {
      const response = await searchHospitals({
        search: filters.search,
        category: filters.category || undefined,
        emergency: filters.emergency || undefined,
        page,
        limit: 12
      });
      setHospitals(response.hospitals);
      setPagination(response.pagination);
    } catch (error) {
      toast.error('Failed to search hospitals');
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    fetchHospitals();
  }, [filters, page, fetchHospitals]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  return (
    <>
      <Helmet>
        <title>Search Results - Hospital Locator</title>
      </Helmet>
      <div className="pt-20 min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Search Header */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
          <div className="container mx-auto px-4">
            <div className="flex items-center space-x-3 mb-4">
              <FaSearch size={24} />
              <h1 className="text-3xl font-bold">Search Hospitals</h1>
            </div>
            <p className="text-lg">Found {pagination.total} hospitals</p>
          </div>
        </section>

        {/* Content */}
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <HospitalFilters onFilterChange={handleFilterChange} filters={filters} />
            </div>

            {/* Hospital List */}
            <div className="lg:col-span-3">
              {loading ? (
                <Loader />
              ) : hospitals.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600 dark:text-gray-400 text-lg">No hospitals found matching your criteria</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {hospitals.map((hospital) => (
                      <HospitalCard key={hospital.id} hospital={hospital} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {pagination.pages > 1 && (
                    <div className="flex justify-center items-center space-x-4 mt-12">
                      <button
                        onClick={() => setPage(page - 1)}
                        disabled={page === 1}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
                      >
                        Previous
                      </button>
                      <div className="flex space-x-2">
                        {[...Array(Math.min(5, pagination.pages))].map((_, i) => {
                          const pageNum = Math.max(1, page - 2) + i;
                          if (pageNum > pagination.pages) return null;
                          return (
                            <button
                              key={pageNum}
                              onClick={() => setPage(pageNum)}
                              className={`px-3 py-2 rounded-lg transition ${
                                pageNum === page
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300'
                              }`}
                            >
                              {pageNum}
                            </button>
                          );
                        })}
                      </div>
                      <button
                        onClick={() => setPage(page + 1)}
                        disabled={page === pagination.pages}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchResults;
