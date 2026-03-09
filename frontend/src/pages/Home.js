import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
FaPaw, FaHeart, FaUsers, FaShieldAlt, FaArrowRight, FaCheckCircle,
FaDog, FaCat, FaDove, FaBone, FaStar, FaQuoteLeft
} from 'react-icons/fa';

const Home = () => {
const { isAuthenticated } = useAuth();

// Optimized image URLs with proper sizing
const images = {
hero: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1200&h=800&fit=crop&auto=format&q=80',
dog: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600&h=600&fit=crop&auto=format&q=80',
cat: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&h=600&fit=crop&auto=format&q=80',
bird: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=600&h=600&fit=crop&auto=format&q=80',
rabbit: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=600&h=600&fit=crop&auto=format&q=80',
care: 'https://images.unsplash.com/photo-1551717743-49959800b1f6?w=800&h=600&fit=crop&auto=format&q=80',
owner: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&h=600&fit=crop&auto=format&q=80',
sitter: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=600&fit=crop&auto=format&q=80',
};

return (
<div className="min-h-screen bg-[#FFF8E7]">
  {/* Hero Section */}
  <section className="relative bg-[#FFF8E7] text-gray-800 overflow-hidden">
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center space-x-2 bg-primary-100 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <FaPaw className="text-primary-600" />
            <span className="text-gray-800">Trusted by 10,000+ Pet Owners</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-gray-900 mb-6">
            Your Pet's
            <span className="block text-gray-900">Home</span>
            <span className="block text-primary-600 mt-2">Away From</span>
            <span className="block text-primary-600">Home</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-xl mb-8">
            Connect with trusted pet sitters who genuinely care. Whether you're traveling, working, or just need a helping hand, we've got you covered.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/register"
                  className="group bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 inline-flex items-center justify-center"
                >
                  Get Started Free
                  <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/sitters"
                  className="bg-white border-2 border-primary-300 hover:border-primary-500 text-gray-800 px-8 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 inline-flex items-center justify-center"
                >
                  Browse Sitters
                </Link>
              </>
            ) : (
              <Link
                to="/dashboard"
                className="group bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 inline-flex items-center justify-center"
              >
                Go to Dashboard
                <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center space-x-2">
              <FaCheckCircle className="text-success-500 text-xl" />
              <span className="text-sm text-gray-700">Verified Sitters</span>
            </div>
            <div className="flex items-center space-x-2">
              <FaCheckCircle className="text-success-500 text-xl" />
              <span className="text-sm text-gray-700">24/7 Support</span>
            </div>
            <div className="flex items-center space-x-2">
              <FaCheckCircle className="text-success-500 text-xl" />
              <span className="text-sm text-gray-700">Secure Platform</span>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative mt-8 lg:mt-0">
          <img
            src={images.hero}
            alt="Happy dog with owner"
            className="relative rounded-3xl w-full h-auto object-cover"
            loading="eager"
          />
        </div>
      </div>
    </div>
  </section>

  {/* How It Works Section */}
  <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FFF8E7]">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          How It Works
        </h2>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          Simple, secure, and stress-free. Get started in minutes.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        {[
          {
            icon: FaPaw,
            title: 'Post Your Request',
            description: 'Tell us about your pet and when you need care. Set your dates and location. It takes just 2 minutes.',
            bgColor: 'bg-primary-100',
            iconColor: 'text-primary-600',
          },
          {
            icon: FaUsers,
            title: 'Find Perfect Sitters',
            description: 'Browse verified pet sitters in your area. Read reviews, check profiles, and see their experience.',
            bgColor: 'bg-secondary-100',
            iconColor: 'text-secondary-600',
          },
          {
            icon: FaHeart,
            title: 'Connect & Trust',
            description: 'Message sitters directly, ask questions, and build trust. Our review system ensures quality care.',
            bgColor: 'bg-accent-100',
            iconColor: 'text-accent-600',
          },
        ].map((step, index) => (
          <div
            key={index}
            className="group relative bg-white rounded-3xl p-8 border-2 border-gray-200 hover:border-primary-400 transition-all duration-300"
          >
            <div className={`${step.bgColor} w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
              <step.icon className={`${step.iconColor} text-3xl`} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
            <p className="text-gray-700 leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* Why Trust Us Section */}
  <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FFF8E7]">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="relative">
            <img
              src={images.care}
              alt="Pet care"
              className="relative rounded-3xl w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2 space-y-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Pet Owners Trust Us
            </h2>
            <p className="text-xl text-gray-700">
              We've built a platform that puts your pet's safety and happiness first.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                icon: FaShieldAlt,
                title: 'Verified & Vetted',
                description: 'Every sitter goes through our verification process. We check backgrounds and verify experience.',
              },
              {
                icon: FaStar,
                title: 'Real Reviews',
                description: 'Read authentic reviews from pet owners who have used our platform. No fake reviews, ever.',
              },
              {
                icon: FaUsers,
                title: 'Active Community',
                description: 'Join thousands of pet lovers who care about animals as much as you do.',
              },
              {
                icon: FaHeart,
                title: '24/7 Support',
                description: 'Our team is always here to help. Reach out anytime with questions or concerns.',
              },
            ].map((feature, index) => (
              <div key={index} className="flex items-start space-x-4 group">
                <div className="flex-shrink-0 bg-white p-3 rounded-xl border-2 border-gray-200">
                  <feature.icon className="text-primary-600 text-2xl" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* For Pet Owners Section */}
  <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FFF8E7]">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center space-x-2 bg-primary-100 px-4 py-2 rounded-full text-sm font-semibold text-primary-700">
            <FaDog />
            <span>For Pet Owners</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Peace of Mind When You're Away
          </h2>

          <p className="text-xl text-gray-700 leading-relaxed">
            Traveling for work? Going on vacation? Or just need someone to check in? Find trusted sitters who will treat your pet like family.
          </p>

          <ul className="space-y-4">
            {[
              'Browse verified sitters in your area',
              'Read reviews from other pet owners',
              'Message sitters before booking',
              'Get daily updates and photos',
              'Secure and easy to use',
            ].map((benefit, index) => (
              <li key={index} className="flex items-center space-x-3">
                <FaCheckCircle className="text-success-500 text-xl flex-shrink-0" />
                <span className="text-gray-700 text-lg">{benefit}</span>
              </li>
            ))}
          </ul>

          {!isAuthenticated && (
            <Link
              to="/register"
              className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300"
            >
              <span>Join as Pet Owner</span>
              <FaArrowRight />
            </Link>
          )}
        </div>

        <div className="relative">
          <img
            src={images.owner}
            alt="Pet owner with dog"
            className="relative rounded-3xl w-full h-auto object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </section>

  {/* For Pet Sitters Section */}
  <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FFF8E7]">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1 relative">
          <img
            src={images.sitter}
            alt="Pet sitter with cat"
            className="relative rounded-3xl w-full h-auto object-cover"
            loading="lazy"
          />
        </div>

        <div className="order-1 lg:order-2 space-y-8">
          <div className="inline-flex items-center space-x-2 bg-secondary-100 px-4 py-2 rounded-full text-sm font-semibold text-secondary-700">
            <FaCat />
            <span>For Pet Sitters</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Turn Your Love for Pets Into Opportunities
          </h2>

          <p className="text-xl text-gray-700 leading-relaxed">
            Love animals but can't have a pet full-time? Help pet owners while earning extra income and spending time with amazing pets.
          </p>

          <ul className="space-y-4">
            {[
              'Set your own schedule and rates',
              'Build your reputation with reviews',
              'Connect with pet owners in your area',
              'Help pets while earning income',
              'Join a community of animal lovers',
            ].map((benefit, index) => (
              <li key={index} className="flex items-center space-x-3">
                <FaCheckCircle className="text-success-500 text-xl flex-shrink-0" />
                <span className="text-gray-700 text-lg">{benefit}</span>
              </li>
            ))}
          </ul>

          {!isAuthenticated && (
            <Link
              to="/register"
              className="inline-flex items-center space-x-2 bg-secondary-600 hover:bg-secondary-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300"
            >
              <span>Become a Sitter</span>
              <FaArrowRight />
            </Link>
          )}
        </div>
      </div>
    </div>
  </section>

  {/* Animals We Care For Section */}
  <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FFF8E7]">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          All Pets Welcome
        </h2>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto">
          We care for all types of pets. Find sitters experienced with your furry, feathered, or scaled friend.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { name: 'Dogs', icon: FaDog, image: images.dog, bgColor: 'bg-primary-500' },
          { name: 'Cats', icon: FaCat, image: images.cat, bgColor: 'bg-accent-500' },
          { name: 'Birds', icon: FaDove, image: images.bird, bgColor: 'bg-secondary-500' },
          { name: 'Small Pets', icon: FaBone, image: images.rabbit, bgColor: 'bg-success-500' },
        ].map((pet, index) => (
          <div
            key={index}
            className={`group relative overflow-hidden rounded-3xl ${pet.bgColor} aspect-square cursor-pointer transition-all duration-300`}
          >
            <img
              src={pet.image}
              alt={pet.name}
              className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                <pet.icon className="text-white text-3xl mb-2" />
                <h3 className="text-2xl font-bold text-white">{pet.name}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* Testimonials Section */}
  <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FFF8E7]">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Loved by Pet Owners & Sitters
        </h2>
        <p className="text-xl text-gray-700">
          Real stories from our community
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            name: 'Emily Rodriguez',
            role: 'Pet Owner',
            rating: 5,
            text: 'Found the perfect sitter for my golden retriever Max. Sarah was amazing and sent daily photos. I felt completely at ease during my trip.',
            pet: 'Dog Owner',
          },
          {
            name: 'Michael Chen',
            role: 'Pet Sitter',
            rating: 5,
            text: 'I love being able to help pet owners while spending time with amazing pets. The platform makes it so easy to connect and build trust.',
            pet: 'Pet Sitter',
          },
          {
            name: 'Jessica Martinez',
            role: 'Pet Owner',
            rating: 5,
            text: 'My cat needed special care while I was away. Found a sitter with experience in special needs pets. Highly recommend this platform!',
            pet: 'Cat Owner',
          },
        ].map((testimonial, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl p-8 border-2 border-gray-200 transition-all duration-300"
          >
            <div className="flex items-center mb-6">
              {[...Array(testimonial.rating)].map((_, i) => (
                <FaStar key={i} className="text-secondary-500 text-lg" />
              ))}
            </div>
            <FaQuoteLeft className="text-primary-200 text-4xl mb-4" />
            <p className="text-gray-700 mb-6 leading-relaxed text-lg">
              "{testimonial.text}"
            </p>
            <div className="border-t border-gray-200 pt-6">
              <p className="font-bold text-gray-900 text-lg">{testimonial.name}</p>
              <p className="text-gray-700 text-sm">{testimonial.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>

  {/* CTA Section */}
  <section className="py-24 px-4 sm:px-6 lg:px-8 bg-primary-600 text-white relative overflow-hidden">
    <div className="relative max-w-4xl mx-auto text-center">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        Ready to Get Started?
      </h2>
      <p className="text-xl md:text-2xl mb-10 text-white/90 max-w-2xl mx-auto">
        Join thousands of pet owners and sitters who trust PetCare for their pet care needs.
      </p>
      {!isAuthenticated && (
        <Link
          to="/register"
          className="inline-flex items-center space-x-2 bg-secondary-500 hover:bg-secondary-600 text-white px-10 py-5 rounded-2xl text-lg font-semibold transition-all duration-300"
        >
          <span>Create Your Free Account</span>
          <FaArrowRight />
        </Link>
      )}
    </div>
  </section>

  {/* Footer */}
  <footer className="bg-gray-800 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="bg-primary-500 p-2 rounded-lg">
              <FaPaw className="text-white text-xl" />
            </div>
            <span className="text-2xl font-bold text-white">PetCare</span>
          </div>
          <p className="text-gray-400 max-w-md">
            Connecting pet owners with trusted sitters.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">For Owners</h3>
          <ul className="space-y-2">
            <li><Link to="/sitters" className="hover:text-white transition-colors">Find Sitters</Link></li>
            <li><Link to="/register" className="hover:text-white transition-colors">Sign Up</Link></li>
            <li><Link to="/requests/create" className="hover:text-white transition-colors">Post Request</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">For Sitters</h3>
          <ul className="space-y-2">
            <li><Link to="/requests" className="hover:text-white transition-colors">Browse Requests</Link></li>
            <li><Link to="/register" className="hover:text-white transition-colors">Become a Sitter</Link></li>
            <li><Link to="/sitters" className="hover:text-white transition-colors">View Profiles</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} PetCare. All rights reserved.</p>
      </div>
    </div>
  </footer>
</div>
);
};

export default Home;
