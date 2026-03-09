const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Request = require('./models/Request');
const Review = require('./models/Review');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/petcare';

// Sample data
const sampleUsers = [
  {
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    password: 'password123',
    role: 'pet_sitter',
    phone: '+1 234-567-8900',
    location: 'New York, NY',
    bio: 'Experienced pet sitter with 5+ years of caring for dogs and cats. I love spending time with furry friends and ensuring they feel comfortable and happy while their owners are away.',
    experience: 'expert',
    availability: true,
    profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
  {
    name: 'Michael Chen',
    email: 'michael@example.com',
    password: 'password123',
    role: 'pet_sitter',
    phone: '+1 234-567-8901',
    location: 'Los Angeles, CA',
    bio: 'Passionate animal lover specializing in small dogs and cats. Available for weekend and holiday pet sitting. Your pets will be in caring hands!',
    experience: 'intermediate',
    availability: true,
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    name: 'Emily Rodriguez',
    email: 'emily@example.com',
    password: 'password123',
    role: 'pet_owner',
    phone: '+1 234-567-8902',
    location: 'Chicago, IL',
    bio: 'Proud owner of two golden retrievers. Looking for trusted sitters when I travel for work.',
    pets: [
      {
        name: 'Max',
        type: 'dog',
        breed: 'Golden Retriever',
        age: 3,
        image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=400&fit=crop',
        specialNeeds: 'Needs daily walks and medication in the morning',
      },
      {
        name: 'Bella',
        type: 'dog',
        breed: 'Golden Retriever',
        age: 2,
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop',
      },
    ],
  },
  {
    name: 'David Kim',
    email: 'david@example.com',
    password: 'password123',
    role: 'pet_owner',
    phone: '+1 234-567-8903',
    location: 'San Francisco, CA',
    bio: 'Cat enthusiast and owner of three adorable felines. Need reliable sitters for my frequent business trips.',
    pets: [
      {
        name: 'Whiskers',
        type: 'cat',
        breed: 'Persian',
        age: 5,
        image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=400&fit=crop',
      },
      {
        name: 'Luna',
        type: 'cat',
        breed: 'Siamese',
        age: 3,
        image: 'https://images.unsplash.com/photo-1571566882372-1598d88abd90?w=400&h=400&fit=crop',
      },
      {
        name: 'Shadow',
        type: 'cat',
        breed: 'Maine Coon',
        age: 4,
        image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=400&fit=crop',
      },
    ],
  },
  {
    name: 'Jessica Martinez',
    email: 'jessica@example.com',
    password: 'password123',
    role: 'pet_sitter',
    phone: '+1 234-567-8904',
    location: 'Miami, FL',
    bio: 'Veterinary student with extensive experience caring for all types of pets. Available for long-term and short-term pet sitting.',
    experience: 'expert',
    availability: true,
    profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
  },
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Request.deleteMany({});
    await Review.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const createdUsers = [];
    for (const userData of sampleUsers) {
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const user = new User({
        ...userData,
        password: hashedPassword,
      });
      await user.save();
      createdUsers.push(user);
      console.log(`Created user: ${user.name}`);
    }

    // Create sample requests
    const petOwners = createdUsers.filter((u) => u.role === 'pet_owner');
    const petSitters = createdUsers.filter((u) => u.role === 'pet_sitter');

    if (petOwners.length > 0 && petOwners[0].pets && petOwners[0].pets.length > 0) {
      const request1 = new Request({
        owner: petOwners[0]._id,
        pet: petOwners[0].pets[0],
        startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        endDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
        location: petOwners[0].location,
        description: 'Looking for a caring sitter for my beloved pet. Need someone who can provide daily walks, feeding, and lots of attention. Pet is friendly and well-trained.',
        status: 'open',
      });
      await request1.save();
      console.log('Created request 1');

      // Create an accepted request
      if (petSitters.length > 0) {
        const request2 = new Request({
          owner: petOwners[0]._id,
          pet: petOwners[0].pets[1] || petOwners[0].pets[0],
          startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
          endDate: new Date(Date.now() + 17 * 24 * 60 * 60 * 1000),
          location: petOwners[0].location,
          description: 'Weekend pet care needed. Pet is very social and loves to play.',
          status: 'accepted',
          acceptedBy: petSitters[0]._id,
        });
        await request2.save();
        console.log('Created request 2 (accepted)');
      }
    }

    // Create sample reviews
    if (petSitters.length > 0 && petOwners.length > 0) {
      const review1 = new Review({
        reviewer: petOwners[0]._id,
        reviewed: petSitters[0]._id,
        rating: 5,
        comment: 'Sarah was amazing! Took great care of Max and sent daily updates with photos. Highly recommend!',
      });
      await review1.save();

      const review2 = new Review({
        reviewer: petOwners[0]._id,
        reviewed: petSitters[1]?._id || petSitters[0]._id,
        rating: 4,
        comment: 'Very professional and caring. My pet felt comfortable right away.',
      });
      await review2.save();

      // Update sitter ratings
      for (const sitter of petSitters) {
        const reviews = await Review.find({ reviewed: sitter._id });
        if (reviews.length > 0) {
          const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
          sitter.rating = Math.round(avgRating * 10) / 10;
          sitter.reviewCount = reviews.length;
          await sitter.save();
        }
      }
      console.log('Created reviews and updated ratings');
    }

    console.log('\n✅ Database seeded successfully!');
    console.log('\nSample accounts created:');
    console.log('Pet Sitters:');
    petSitters.forEach((s) => console.log(`  - ${s.email} / password123`));
    console.log('Pet Owners:');
    petOwners.forEach((o) => console.log(`  - ${o.email} / password123`));

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

