import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import axios from 'axios';
import { FaPaw, FaPlus, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';

const Requests = () => {
  const { user } = useAuth();
  const { showSuccess } = useNotification();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const previousRequestStatuses = useRef(new Map());

  useEffect(() => {
    fetchRequests();
  }, [filter, user]);

  const fetchRequests = async () => {
    try {
      const params = {};
      if (user?.role === 'pet_owner') {
        params.owner = user.id;
      }
      if (filter !== 'all') {
        params.status = filter;
      }

      const response = await axios.get('/api/requests', { params });
      const fetchedRequests = response.data || [];
      
      // Check for newly accepted requests (for owners)
      if (user?.role === 'pet_owner') {
        fetchedRequests.forEach((request) => {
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
      
      setRequests(fetchedRequests);
    } catch (error) {
      console.error('Error fetching requests:', error);
      // Set empty array on error to prevent UI issues
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 bg-[#FFF8E7]">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-5xl font-bold text-primary-600 mb-3">Pet Care Requests</h1>
            <p className="text-gray-600 text-lg">
              {user?.role === 'pet_owner'
                ? 'Manage your pet care requests'
                : 'Browse available pet care requests'}
            </p>
          </div>
          {user?.role === 'pet_owner' && (
            <Link
              to="/requests/create"
              className="bg-primary-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-600 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center"
            >
              <FaPlus className="mr-2" />
              New Request
            </Link>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-2 mb-6 border-b border-gray-200">
          {['all', 'open', 'accepted', 'completed'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 font-medium transition-colors ${
                filter === status
                  ? 'border-b-2 border-primary-600 text-primary-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Requests Grid */}
        {requests.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requests.map((request) => (
              <Link
                key={request._id}
                to={`/requests/${request._id}`}
                className="bg-white rounded-2xl transition-all overflow-hidden border-2 border-gray-200 hover:border-primary-400"
              >
                {request.pet?.image ? (
                  <img
                    src={request.pet.image}
                    alt={request.pet.name}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <div className="w-full h-48 bg-primary-100 flex items-center justify-center">
                    <FaPaw className="text-6xl text-primary-300" />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold text-gray-800">{request.pet?.name}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        request.status === 'open'
                          ? 'bg-green-100 text-green-800'
                          : request.status === 'accepted'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {request.status}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{request.pet?.type} • {request.pet?.breed}</p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center">
                      <FaCalendar className="mr-2 text-primary-600" />
                      {new Date(request.startDate).toLocaleDateString()} -{' '}
                      {new Date(request.endDate).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <FaMapMarkerAlt className="mr-2 text-primary-600" />
                      {request.location}
                    </div>
                  </div>
                  {request.acceptedBy && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-600">
                        Accepted by: <span className="font-semibold">{request.acceptedBy.name}</span>
                      </p>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border-2 border-gray-200 p-12 text-center">
            <FaPaw className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No requests found</h3>
            <p className="text-gray-600 mb-6">
              {user?.role === 'pet_owner'
                ? 'Create your first pet care request to get started.'
                : 'No requests match your filters.'}
            </p>
            {user?.role === 'pet_owner' && (
              <Link
                to="/requests/create"
                className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors inline-flex items-center"
              >
                <FaPlus className="mr-2" />
                Create Request
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Requests;

