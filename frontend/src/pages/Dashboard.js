import React, { useEffect, useState, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import axios from 'axios';
import { FaPaw, FaPlus, FaCalendar, FaHeart, FaDog, FaCat, FaCheckCircle } from 'react-icons/fa';

// Skeleton loader for stats
const StatSkeleton = () => (
  <div className="bg-white rounded-2xl shadow-lg p-8 animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
    <div className="h-10 bg-gray-200 rounded w-1/3"></div>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const { showSuccess } = useNotification();
  const [stats, setStats] = useState({
    requests: 0,
    accepted: 0,
    completed: 0,
  });
  const [recentRequests, setRecentRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const previousRequestStatuses = useRef(new Map());

  // Fetch dashboard data only once when user is available
  useEffect(() => {
    if (user?.id) {
      fetchDashboardData();
    } else {
      setLoading(false);
    }
  }, [user?.id]);

  const fetchDashboardData = async () => {
    if (!user) return;

    try {
      const requestsParams = {};
      if (user.role === 'pet_owner' && user.id) {
        requestsParams.owner = user.id;
      }

      // Only fetch what we need
      const requestsRes = await axios.get('/api/requests', { params: requestsParams });
      const requests = requestsRes.data || [];
      
      // Check for newly accepted requests (for owners)
      if (user.role === 'pet_owner') {
        requests.forEach((request) => {
          const requestId = request._id;
          const previousStatus = previousRequestStatuses.current.get(requestId);
          const currentStatus = request.status;
          
          // If a request was just accepted (was open, now accepted)
          // Only show notification if we had a previous status (not on first load)
          if (previousStatus && previousStatus === 'open' && currentStatus === 'accepted' && request.acceptedBy) {
            const sitterName = request.acceptedBy?.name || 'a pet sitter';
            showSuccess(
              `Great news! Your request for ${request.pet?.name || 'your pet'} has been accepted by ${sitterName}!`,
              'Request Accepted! 🎉'
            );
          }
          
          // Update the stored status
          previousRequestStatuses.current.set(requestId, currentStatus);
        });
      }
      
      // Get recent requests
      setRecentRequests(requests.slice(0, 5));

      // Calculate stats based on role
      if (user.role === 'pet_owner') {
        setStats({
          requests: requests.length,
          accepted: requests.filter((r) => r.status === 'accepted').length,
          completed: requests.filter((r) => r.status === 'completed').length,
        });
      } else {
        // For sitters, only count requests they've accepted
        const acceptedRequests = requests.filter(
          (r) => r.acceptedBy?._id === user.id || r.acceptedBy?.id === user.id
        );
        setStats({
          requests: acceptedRequests.length,
          accepted: acceptedRequests.filter((r) => r.status === 'accepted').length,
          completed: acceptedRequests.filter((r) => r.status === 'completed').length,
        });
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setStats({ requests: 0, accepted: 0, completed: 0 });
      setRecentRequests([]);
    } finally {
      setLoading(false);
    }
  };

  // Memoize role badge
  const roleBadge = useMemo(() => {
    if (!user) return null;
    return (
      <div className={`px-5 py-2.5 rounded-full text-sm font-bold shadow-md ${
        user.role === 'pet_owner' 
          ? 'bg-accent-100 text-accent-700' 
          : 'bg-secondary-100 text-secondary-700'
      }`}>
        {user.role === 'pet_owner' ? (
          <span className="flex items-center"><FaDog className="mr-2" /> Pet Owner</span>
        ) : (
          <span className="flex items-center"><FaCat className="mr-2" /> Pet Sitter</span>
        )}
      </div>
    );
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-[#FFF8E7]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[...Array(3)].map((_, i) => (
              <StatSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-primary-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-3">
                Welcome back, {user?.name}!
              </h1>
              <p className="text-xl text-gray-600">
                {user?.role === 'pet_owner'
                  ? 'Manage your pet care requests and find trusted sitters.'
                  : 'Browse available pet care requests and help pet owners.'}
              </p>
            </div>
            {roleBadge}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-3xl transition-all duration-300 p-8 border-2 border-gray-200 hover:border-primary-400">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-gray-600 text-sm font-medium mb-2">Total Requests</p>
                <p className="text-4xl font-bold text-gray-900">{stats.requests}</p>
              </div>
              <div className="bg-primary-100 p-4 rounded-2xl">
                <FaCalendar className="text-primary-600 text-3xl" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-3xl transition-all duration-300 p-8 border-2 border-gray-200 hover:border-primary-400">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-gray-600 text-sm font-medium mb-2">Accepted</p>
                <p className="text-4xl font-bold text-gray-900">{stats.accepted}</p>
              </div>
              <div className="bg-success-100 p-4 rounded-2xl">
                <FaCheckCircle className="text-success-600 text-3xl" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-3xl transition-all duration-300 p-8 border-2 border-gray-200 hover:border-primary-400">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-gray-600 text-sm font-medium mb-2">Completed</p>
                <p className="text-4xl font-bold text-gray-900">{stats.completed}</p>
              </div>
              <div className="bg-secondary-100 p-4 rounded-2xl">
                <FaPaw className="text-secondary-600 text-3xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {user?.role === 'pet_owner' && (
            <Link
              to="/requests/create"
              className="group relative bg-primary-500 text-white rounded-3xl p-10 hover:scale-105 transition-all duration-300 overflow-hidden border-2 border-primary-600"
            >
              <div className="absolute inset-0 bg-primary-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <FaPlus className="text-5xl mb-6" />
                <h3 className="text-3xl font-bold mb-3">Post a Pet Care Request</h3>
                <p className="text-primary-100 text-lg leading-relaxed">
                  Need someone to care for your pet? Create a new request and find trusted sitters in your area.
                </p>
              </div>
            </Link>
          )}

          <Link
            to={user?.role === 'pet_owner' ? '/sitters' : '/requests'}
            className="group relative bg-secondary-500 text-white rounded-3xl p-10 hover:scale-105 transition-all duration-300 overflow-hidden border-2 border-secondary-600"
          >
            <div className="absolute inset-0 bg-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative">
              <FaHeart className="text-5xl mb-6" />
              <h3 className="text-3xl font-bold mb-3">
                {user?.role === 'pet_owner' ? 'Browse Pet Sitters' : 'Browse Requests'}
              </h3>
              <p className="text-secondary-100 text-lg leading-relaxed">
                {user?.role === 'pet_owner'
                  ? 'Find experienced pet sitters in your area. Read reviews and connect with trusted caregivers.'
                  : 'Find pets that need care in your area. Help pet owners while spending time with amazing animals.'}
              </p>
            </div>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-3xl p-8 border-2 border-gray-200">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Recent Activity</h2>
            <Link
              to="/requests"
              className="text-primary-600 hover:text-primary-700 font-semibold transition-colors"
            >
              View all →
            </Link>
          </div>
          
          {recentRequests.length > 0 ? (
            <div className="space-y-4">
              {recentRequests.map((request) => (
                <Link
                  key={request._id}
                  to={`/requests/${request._id}`}
                  className="block group border-2 border-gray-200 rounded-2xl p-6 hover:border-primary-400 transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                      <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center border-2 border-primary-200 group-hover:scale-110 transition-transform">
                        <FaPaw className="text-primary-600 text-3xl" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{request.pet?.name || 'Pet'}</h3>
                        <p className="text-gray-600 mb-2">
                          {new Date(request.startDate).toLocaleDateString()} -{' '}
                          {new Date(request.endDate).toLocaleDateString()}
                        </p>
                        <p className="text-sm text-gray-500">{request.location}</p>
                      </div>
                    </div>
                    <span
                      className={`px-4 py-2 rounded-full text-sm font-semibold ${
                        request.status === 'open'
                          ? 'bg-success-100 text-success-700'
                          : request.status === 'accepted'
                          ? 'bg-secondary-100 text-secondary-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {request.status}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaPaw className="text-5xl text-primary-400" />
              </div>
              <p className="text-xl text-gray-600 mb-6">No recent activity</p>
              {user?.role === 'pet_owner' && (
                <Link
                  to="/requests/create"
                  className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300"
                >
                  <FaPlus />
                  <span>Create your first request</span>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
