import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaPaw, FaUser, FaSignOutAlt, FaBars, FaTimes, FaDog, FaCat } from 'react-icons/fa';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-primary-500 via-primary-600 to-primary-500 sticky top-0 z-50 border-b-2 border-primary-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-white p-3 rounded-xl group-hover:scale-110 transition-transform border-2 border-white/20">
              <FaPaw className="text-primary-600 text-2xl" />
            </div>
            <span className="text-3xl font-extrabold text-white tracking-tight">PetCare</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/"
              className="text-white hover:text-primary-100 transition-colors font-semibold px-3 py-2 rounded-lg hover:bg-white/10"
            >
              Home
            </Link>
            <Link
              to="/sitters"
              className="text-white hover:text-primary-100 transition-colors font-semibold px-3 py-2 rounded-lg hover:bg-white/10"
            >
              Find Sitters
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="text-white hover:text-primary-100 transition-colors font-semibold px-3 py-2 rounded-lg hover:bg-white/10"
                >
                  Dashboard
                </Link>
                <Link
                  to="/requests"
                  className="text-white hover:text-primary-100 transition-colors font-semibold px-3 py-2 rounded-lg hover:bg-white/10"
                >
                  Requests
                </Link>
                <Link
                  to="/messages"
                  className="text-white hover:text-primary-100 transition-colors font-semibold px-3 py-2 rounded-lg hover:bg-white/10"
                >
                  Messages
                </Link>
                <div className="flex items-center space-x-3 ml-4 pl-4 border-l-2 border-white/20">
                  <span className={`px-4 py-2 rounded-full text-xs font-bold ${
                    user?.role === 'pet_owner' 
                      ? 'bg-accent-500 text-white' 
                      : 'bg-secondary-500 text-white'
                  }`}>
                    {user?.role === 'pet_owner' ? (
                      <span className="flex items-center"><FaDog className="mr-1" /> Owner</span>
                    ) : (
                      <span className="flex items-center"><FaCat className="mr-1" /> Sitter</span>
                    )}
                  </span>
                  <Link
                    to={`/profile/${user?.id}`}
                    className="flex items-center space-x-2 text-white hover:text-primary-100 transition-colors font-semibold px-3 py-2 rounded-lg hover:bg-white/10"
                  >
                    <FaUser />
                    <span>{user?.name}</span>
                  </Link>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 text-white hover:text-red-200 transition-colors font-semibold px-3 py-2 rounded-lg hover:bg-white/10"
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-white hover:text-primary-100 transition-colors font-semibold px-4 py-2 rounded-lg hover:bg-white/10"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-white text-primary-600 px-6 py-2 rounded-xl hover:bg-primary-50 transition-all font-bold border-2 border-white"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <FaTimes className="text-2xl" />
            ) : (
              <FaBars className="text-2xl" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3 bg-primary-700/50 backdrop-blur-sm rounded-lg mt-2">
            <Link
              to="/"
              className="block text-white hover:text-primary-100 px-4 py-2 rounded-lg hover:bg-white/10 font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/sitters"
              className="block text-white hover:text-primary-100 px-4 py-2 rounded-lg hover:bg-white/10 font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Find Sitters
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="block text-white hover:text-primary-100 px-4 py-2 rounded-lg hover:bg-white/10 font-semibold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  to="/requests"
                  className="block text-white hover:text-primary-100 px-4 py-2 rounded-lg hover:bg-white/10 font-semibold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Requests
                </Link>
                <Link
                  to="/messages"
                  className="block text-white hover:text-primary-100 px-4 py-2 rounded-lg hover:bg-white/10 font-semibold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Messages
                </Link>
                <div className="px-4 py-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    user?.role === 'pet_owner' 
                      ? 'bg-accent-500 text-white' 
                      : 'bg-secondary-500 text-white'
                  }`}>
                    {user?.role === 'pet_owner' ? (
                      <span className="flex items-center"><FaDog className="mr-1" /> Owner</span>
                    ) : (
                      <span className="flex items-center"><FaCat className="mr-1" /> Sitter</span>
                    )}
                  </span>
                </div>
                <Link
                  to={`/profile/${user?.id}`}
                  className="block text-white hover:text-primary-100 px-4 py-2 rounded-lg hover:bg-white/10 font-semibold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Profile
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left text-white hover:text-red-200 px-4 py-2 rounded-lg hover:bg-white/10 font-semibold"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block text-white hover:text-primary-100 px-4 py-2 rounded-lg hover:bg-white/10 font-semibold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block bg-white text-primary-600 px-4 py-2 rounded-xl text-center font-bold border-2 border-white"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

