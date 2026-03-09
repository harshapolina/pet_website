import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { FaStar, FaMapMarkerAlt, FaUser, FaHeart, FaPaw } from 'react-icons/fa';

const Profile = () => {
  const { id } = useParams();
  const { user: currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
    fetchReviews();
  }, [id]);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`/api/users/${id}`);
      setProfile(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`/api/reviews/${id}`);
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Profile not found</h2>
        </div>
      </div>
    );
  }

  const isOwnProfile = currentUser?.id === profile._id || currentUser?.id === profile.id;

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Profile Header */}
          <div className="bg-primary-600 p-8 text-white shadow-xl">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
              {profile.profileImage ? (
                <img
                  src={profile.profileImage}
                  alt={profile.name}
                  className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
                />
              ) : (
                <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg bg-white flex items-center justify-center">
                  <span className="text-5xl font-bold text-primary-600">
                    {profile.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl font-bold mb-2">{profile.name}</h1>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-4">
                  {profile.location && (
                    <div className="flex items-center">
                      <FaMapMarkerAlt className="mr-2" />
                      {profile.location}
                    </div>
                  )}
                  {profile.role === 'pet_sitter' && profile.rating > 0 && (
                    <div className="flex items-center">
                      <FaStar className="mr-2 text-secondary-400" />
                      <span className="font-semibold">{profile.rating.toFixed(1)}</span>
                      {profile.reviewCount > 0 && (
                        <span className="ml-1">({profile.reviewCount} reviews)</span>
                      )}
                    </div>
                  )}
                  {profile.role === 'pet_sitter' && profile.availability && (
                    <span className="bg-green-500 px-3 py-1 rounded-full text-sm font-medium">
                      Available
                    </span>
                  )}
                </div>
                {profile.bio && (
                  <p className="text-primary-100 max-w-2xl">{profile.bio}</p>
                )}
              </div>
            </div>
          </div>

          <div className="p-8">
            {/* Role Badge */}
            <div className="mb-6">
              <span className={`inline-block px-5 py-2.5 rounded-full font-semibold shadow-md ${
                profile.role === 'pet_owner' 
                  ? 'bg-accent-100 text-accent-700' 
                  : 'bg-secondary-100 text-secondary-700'
              }`}>
                {profile.role === 'pet_owner' ? '🐾 Pet Owner' : '❤️ Pet Sitter'}
              </span>
              {profile.role === 'pet_sitter' && profile.experience && (
                <span className="ml-3 inline-block bg-primary-100 text-primary-700 px-5 py-2.5 rounded-full font-semibold shadow-md">
                  {profile.experience.charAt(0).toUpperCase() + profile.experience.slice(1)} Level
                </span>
              )}
            </div>

            {/* Pets (for pet owners) */}
            {profile.role === 'pet_owner' && profile.pets && profile.pets.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Pets</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {profile.pets.map((pet, index) => (
                    <div key={index} className="border-2 border-primary-200 rounded-xl p-5 hover:shadow-lg transition-all bg-white">
                      {pet.image ? (
                        <img
                          src={pet.image}
                          alt={pet.name}
                          className="w-full h-32 object-cover rounded-lg mb-3"
                        />
                      ) : (
                        <div className="w-full h-32 bg-primary-100 rounded-lg flex items-center justify-center mb-3">
                          <FaPaw className="text-4xl text-primary-300" />
                        </div>
                      )}
                      <h3 className="font-semibold text-gray-800">{pet.name}</h3>
                      <p className="text-sm text-gray-600">
                        {pet.type} • {pet.breed}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            {profile.role === 'pet_sitter' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Reviews</h2>
                {reviews.length > 0 ? (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div key={review._id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-primary-200 rounded-full flex items-center justify-center">
                              <FaUser className="text-primary-600" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-800">
                                {review.reviewer?.name || 'Anonymous'}
                              </p>
                              <div className="flex items-center">
                                {[...Array(5)].map((_, i) => (
                                  <FaStar
                                    key={i}
                                    className={`text-sm ${
                                      i < review.rating
                                        ? 'text-secondary-500'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                          <span className="text-sm text-gray-500">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        {review.comment && (
                          <p className="text-gray-600 mt-2">{review.comment}</p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <FaStar className="text-4xl mx-auto mb-2 opacity-50" />
                    <p>No reviews yet</p>
                  </div>
                )}
              </div>
            )}

            {/* Contact Button */}
            {!isOwnProfile && currentUser && (
              <div className="mt-8 pt-8 border-t border-gray-200">
                <Link
                  to={`/messages?user=${profile._id}`}
                  className="bg-primary-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-primary-600 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl inline-flex items-center"
                >
                  <FaHeart className="mr-2" />
                  Send Message
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

