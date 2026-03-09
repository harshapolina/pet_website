import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import axios from 'axios';
import { FaPaw, FaCalendar, FaMapMarkerAlt, FaUser, FaHeart, FaCheck, FaStar } from 'react-icons/fa';

const RequestDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [accepting, setAccepting] = useState(false);

  useEffect(() => {
    fetchRequest();
  }, [id]);

  const fetchRequest = async () => {
    try {
      const response = await axios.get(`/api/requests/${id}`);
      setRequest(response.data);
    } catch (error) {
      console.error('Error fetching request:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async () => {
    if (!window.confirm('Are you sure you want to accept this request?')) {
      return;
    }

    setAccepting(true);
    try {
      const response = await axios.put(`/api/requests/${id}/accept`);
      const acceptedRequest = response.data;
      
      // Show success notification to sitter
      showSuccess(
        `You have successfully accepted the request for ${acceptedRequest.pet?.name || 'this pet'}!`,
        'Request Accepted!'
      );

      // If owner is viewing, they should see a notification too
      // This will be handled by polling or websockets in a real app
      // For now, we'll show a notification that the owner will be notified
      
      fetchRequest();
    } catch (error) {
      showError(
        error.response?.data?.message || 'Failed to accept request',
        'Error'
      );
    } finally {
      setAccepting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Request not found</h2>
          <Link to="/requests" className="text-primary-600 hover:text-primary-700">
            Go back to requests
          </Link>
        </div>
      </div>
    );
  }

  // Check if current user is the owner
  const ownerId = request.owner?._id || request.owner;
  const isOwner = user?.id === ownerId;
  
  // Check if user can accept (must be sitter, request must be open, and not the owner)
  const canAccept = user?.role === 'pet_sitter' && request.status === 'open' && !isOwner && user;
  
  console.log('Request Detail Debug:', {
    userId: user?.id,
    userRole: user?.role,
    ownerId,
    isOwner,
    requestStatus: request.status,
    canAccept
  });

  return (
    <div className="min-h-screen py-12 px-4 bg-[#FFF8E7]">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="text-primary-600 hover:text-primary-700 mb-6 inline-flex items-center"
        >
          ← Back
        </button>

        <div className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden">
          {/* Pet Image */}
          {request.pet?.image ? (
            <img
              src={request.pet.image}
              alt={request.pet.name}
              className="w-full h-96 object-cover"
            />
          ) : (
            <div className="w-full h-96 bg-primary-100 flex items-center justify-center">
              <FaPaw className="text-8xl text-primary-300" />
            </div>
          )}

          <div className="p-8">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">{request.pet?.name}</h1>
                <p className="text-xl text-gray-600">
                  {request.pet?.type} • {request.pet?.breed}
                </p>
              </div>
              <span
                className={`px-4 py-2 rounded-full font-medium ${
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

            {/* Pet Details */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Pet Information</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>
                    <span className="font-medium">Name:</span> {request.pet?.name}
                  </p>
                  <p>
                    <span className="font-medium">Type:</span> {request.pet?.type}
                  </p>
                  {request.pet?.breed && (
                    <p>
                      <span className="font-medium">Breed:</span> {request.pet?.breed}
                    </p>
                  )}
                  {request.pet?.age && (
                    <p>
                      <span className="font-medium">Age:</span> {request.pet.age} years
                    </p>
                  )}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Care Period</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <FaCalendar className="mr-2 text-primary-600" />
                    <span>
                      {new Date(request.startDate).toLocaleDateString()} -{' '}
                      {new Date(request.endDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <FaMapMarkerAlt className="mr-2 text-primary-600" />
                    <span>{request.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Special Needs */}
            {request.pet?.specialNeeds && (
              <div className="mb-8">
                <h3 className="font-semibold text-gray-800 mb-2">Special Needs</h3>
                <p className="text-gray-600 bg-yellow-50 p-4 rounded-lg">
                  {request.pet.specialNeeds}
                </p>
              </div>
            )}

            {/* Description */}
            <div className="mb-8">
              <h3 className="font-semibold text-gray-800 mb-2">Description</h3>
              <p className="text-gray-600 whitespace-pre-wrap">{request.description}</p>
            </div>

            {/* Owner Info */}
            <div className="border-t border-gray-200 pt-6 mb-6">
              <h3 className="font-semibold text-gray-800 mb-4">Pet Owner</h3>
              <Link
                to={`/profile/${request.owner?._id || request.owner}`}
                className="flex items-center space-x-4 hover:bg-gray-50 p-4 rounded-lg transition-colors"
              >
                <div className="w-16 h-16 bg-primary-200 rounded-full flex items-center justify-center">
                  <FaUser className="text-2xl text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{request.owner?.name}</p>
                  {request.owner?.location && (
                    <p className="text-sm text-gray-600">{request.owner.location}</p>
                  )}
                  {request.owner?.rating > 0 && (
                    <div className="flex items-center mt-1">
                      <FaStar className="text-secondary-500 text-sm mr-1" />
                      <span className="text-sm text-gray-600">
                        {request.owner.rating.toFixed(1)} ({request.owner.reviewCount} reviews)
                      </span>
                    </div>
                  )}
                </div>
              </Link>
            </div>

            {/* Accepted By */}
            {request.acceptedBy && (
              <div className="border-t border-gray-200 pt-6 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Accepted By</h3>
                <Link
                  to={`/profile/${request.acceptedBy._id || request.acceptedBy}`}
                  className="flex items-center space-x-4 hover:bg-gray-50 p-4 rounded-lg transition-colors"
                >
                  <div className="w-16 h-16 bg-primary-200 rounded-full flex items-center justify-center">
                    <FaUser className="text-2xl text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{request.acceptedBy.name}</p>
                    {request.acceptedBy.location && (
                      <p className="text-sm text-gray-600">{request.acceptedBy.location}</p>
                    )}
                    {request.acceptedBy.rating > 0 && (
                      <div className="flex items-center mt-1">
                        <FaStar className="text-secondary-500 text-sm mr-1" />
                        <span className="text-sm text-gray-600">
                          {request.acceptedBy.rating.toFixed(1)} ({request.acceptedBy.reviewCount}{' '}
                          reviews)
                        </span>
                      </div>
                    )}
                  </div>
                </Link>
              </div>
            )}

            {/* Actions */}
            {user && (
              <div className="border-t border-gray-200 pt-8 mt-8">
                <div className="flex flex-col sm:flex-row gap-4">
                  {canAccept && (
                    <button
                      onClick={handleAccept}
                      disabled={accepting}
                      className="flex-1 bg-primary-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center"
                    >
                      <FaCheck className="mr-3 text-xl" />
                      {accepting ? 'Accepting...' : 'Accept This Request'}
                    </button>
                  )}
                  {!isOwner && request.owner && (
                    <Link
                      to={`/messages?user=${request.owner._id || request.owner}`}
                      className="flex-1 bg-secondary-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-secondary-600 transition-all duration-300 inline-flex items-center justify-center"
                    >
                      <FaHeart className="mr-3 text-xl" />
                      Message Owner
                    </Link>
                  )}
                  {isOwner && request.acceptedBy && (
                    <Link
                      to={`/messages?user=${request.acceptedBy._id || request.acceptedBy}`}
                      className="flex-1 bg-secondary-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-secondary-600 transition-all duration-300 inline-flex items-center justify-center"
                    >
                      <FaHeart className="mr-3 text-xl" />
                      Message Sitter
                    </Link>
                  )}
                </div>
                {canAccept && (
                  <p className="text-sm text-gray-500 mt-4 text-center">
                    As a pet sitter, you can accept this request to help care for {request.pet?.name || 'this pet'}.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestDetail;

