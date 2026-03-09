import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaStar, FaMapMarkerAlt, FaHeart, FaCat } from 'react-icons/fa';

// Skeleton loader component for better UX
const SitterSkeleton = () => (
  <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 animate-pulse">
    <div className="w-full h-64 bg-gray-200"></div>
    <div className="p-6 space-y-4">
      <div className="h-6 bg-gray-200 rounded w-3/4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      <div className="h-4 bg-gray-200 rounded w-full"></div>
      <div className="h-4 bg-gray-200 rounded w-2/3"></div>
    </div>
  </div>
);

const BrowseSitters = () => {
  const [sitters, setSitters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchLocation, setSearchLocation] = useState('');
  const [searchInput, setSearchInput] = useState('');

  // Debounce search input to avoid too many API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchLocation(searchInput);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput]);

  // Fetch sitters only when searchLocation changes
  const fetchSitters = useCallback(async () => {
    setLoading(true);
    try {
      const params = { role: 'pet_sitter', availability: true };
      if (searchLocation.trim()) {
        params.location = searchLocation.trim();
      }
      const response = await axios.get('/api/users', { params });
      setSitters(response.data || []);
    } catch (error) {
      console.error('Error fetching sitters:', error);
      setSitters([]);
    } finally {
      setLoading(false);
    }
  }, [searchLocation]);

  useEffect(() => {
    fetchSitters();
  }, [fetchSitters]);

  // Memoize filtered results
  const displayedSitters = useMemo(() => sitters, [sitters]);

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-primary-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-600 mb-4">
            Find Trusted Pet Sitters
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Browse verified pet sitters in your area. Read reviews, check profiles, and find the perfect match for your pet.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12 max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-6 flex items-center space-x-4 border-2 border-primary-100 focus-within:border-primary-400 transition-colors">
            <FaMapMarkerAlt className="text-primary-500 text-2xl flex-shrink-0" />
            <input
              type="text"
              placeholder="Search by city or location..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="flex-1 border-none outline-none text-gray-700 text-lg placeholder-gray-400"
            />
          </div>
        </div>

        {/* Sitters Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <SitterSkeleton key={i} />
            ))}
          </div>
        ) : displayedSitters.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedSitters.map((sitter) => (
              <Link
                key={sitter._id}
                to={`/profile/${sitter._id}`}
                className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border-2 border-gray-100 hover:border-primary-300"
              >
                <div className="relative h-64 overflow-hidden">
                  {sitter.profileImage ? (
                    <img
                      src={sitter.profileImage}
                      alt={sitter.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-primary-100 flex items-center justify-center">
                      <div className="w-32 h-32 bg-primary-200 rounded-full flex items-center justify-center shadow-lg">
                        <span className="text-5xl font-bold text-primary-600">
                          {sitter.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    </div>
                  )}
                  {sitter.availability && (
                    <div className="absolute top-4 right-4 bg-success-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg flex items-center space-x-1">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      <span>Available</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-1">{sitter.name}</h3>
                      {sitter.location && (
                        <div className="flex items-center text-gray-600 text-sm">
                          <FaMapMarkerAlt className="mr-2 text-primary-500" />
                          {sitter.location}
                        </div>
                      )}
                    </div>
                    <div className="bg-primary-100 p-2 rounded-xl">
                      <FaCat className="text-primary-600 text-xl" />
                    </div>
                  </div>
                  
                  {sitter.bio && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                      {sitter.bio}
                    </p>
                  )}
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        <FaStar className="text-secondary-500 text-lg mr-1" />
                        <span className="font-bold text-gray-900 text-lg">
                          {sitter.rating > 0 ? sitter.rating.toFixed(1) : 'New'}
                        </span>
                      </div>
                      {sitter.reviewCount > 0 && (
                        <span className="text-gray-500 text-sm">
                          ({sitter.reviewCount} {sitter.reviewCount === 1 ? 'review' : 'reviews'})
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-primary-600 group-hover:text-primary-700 transition-colors">
                      <FaHeart className="mr-2" />
                      <span className="text-sm font-semibold">View</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-xl p-16 text-center border-2 border-gray-100">
            <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaHeart className="text-5xl text-primary-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">No sitters found</h3>
            <p className="text-gray-600 text-lg mb-6">
              {searchLocation
                ? 'Try searching with a different location or check back later.'
                : 'No pet sitters are currently available. Check back soon!'}
            </p>
            {searchLocation && (
              <button
                onClick={() => {
                  setSearchInput('');
                  setSearchLocation('');
                }}
                className="text-primary-600 hover:text-primary-700 font-semibold"
              >
                Clear search
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseSitters;
