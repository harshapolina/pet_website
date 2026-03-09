# PetCare Platform

A MERN stack web application that connects pet owners with trusted pet sitters for temporary pet care. Pet owners can post care requests when they're busy or traveling, while pet lovers can find opportunities to care for pets temporarily.

## 🎯 Features

- **User Authentication**: Secure JWT-based authentication for pet owners and pet sitters
- **Pet Care Requests**: Post and browse pet care requests with detailed information
- **Pet Sitter Profiles**: Browse verified pet sitters with ratings and reviews
- **Messaging System**: Built-in messaging to communicate between owners and sitters
- **Review System**: Rate and review sitters after completed care sessions
- **User Profiles**: Comprehensive profiles with pet information, bio, and location
- **Responsive Design**: Modern, clean UI that works on all devices

## 🏗️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Icons** - Icon library

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd pet2
```

### 2. Install Dependencies

Install backend and frontend dependencies:

```bash
# Install root dependencies (backend)
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

Or use the convenience script:

```bash
npm run install:all
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/petcare
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**For MongoDB Atlas (Cloud):**
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/petcare?retryWrites=true&w=majority
```

### 4. Start MongoDB

**Local MongoDB:**
```bash
# On Windows
mongod

# On macOS/Linux
sudo systemctl start mongod
# or
brew services start mongodb-community
```

**Or use MongoDB Atlas** (cloud-hosted, no local installation needed)

### 5. Run the Application

**Option 1: Run Backend and Frontend Separately**

Terminal 1 (Backend):
```bash
npm run dev
```

Terminal 2 (Frontend):
```bash
npm run client
```

**Option 2: Run Both Together**
```bash
npm run dev:all
```

### 6. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 📁 Project Structure

```
pet2/
├── backend/
│   ├── models/          # MongoDB models (User, Request, Review, Message)
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   └── server.js        # Express server
├── frontend/
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── context/     # React context (Auth)
│   │   ├── pages/       # Page components
│   │   ├── App.js       # Main app component
│   │   └── index.js     # Entry point
│   └── package.json
├── package.json
└── README.md
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Users
- `GET /api/users` - Get all users (with filters)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user profile (protected)

### Requests
- `POST /api/requests` - Create pet care request (protected)
- `GET /api/requests` - Get all requests (with filters)
- `GET /api/requests/:id` - Get request by ID
- `PUT /api/requests/:id/accept` - Accept request (protected)
- `PUT /api/requests/:id` - Update request (protected)
- `DELETE /api/requests/:id` - Delete request (protected)

### Reviews
- `POST /api/reviews` - Create review (protected)
- `GET /api/reviews/:userId` - Get reviews for a user

### Messages
- `POST /api/messages` - Send message (protected)
- `GET /api/messages` - Get messages (protected)
- `PUT /api/messages/:id/read` - Mark message as read (protected)

## 👥 User Roles

### Pet Owner
- Post pet care requests
- Browse and select pet sitters
- Message sitters
- Review sitters after care

### Pet Sitter
- Browse available pet care requests
- Accept requests
- Message pet owners
- Build profile with reviews

## 🎨 Design Features

- Clean, modern UI inspired by the reference design
- Teal and orange color scheme
- Responsive design for mobile, tablet, and desktop
- Smooth transitions and hover effects
- Premium look with gradient backgrounds and shadows
- Multiple scrollable sections with rich content

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected API routes
- Input validation
- CORS configuration

## 📝 Usage Guide

1. **Register/Login**: Create an account as a pet owner or pet sitter
2. **Complete Profile**: Add your bio, location, and pet information
3. **Post/Browse Requests**: 
   - Pet owners can post care requests
   - Pet sitters can browse and accept requests
4. **Connect**: Use the messaging system to communicate
5. **Review**: After completed care, leave reviews and ratings

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally, or
- Check your MongoDB Atlas connection string
- Verify network connectivity

### Port Already in Use
- Change the PORT in `.env` file
- Or kill the process using the port

### CORS Errors
- Ensure backend is running on port 5000
- Check frontend proxy configuration in `frontend/package.json`

### Module Not Found
- Run `npm install` in both root and frontend directories
- Clear node_modules and reinstall if needed

## 🚧 Future Enhancements

- Real-time messaging with WebSockets
- Image upload functionality
- Payment integration
- Calendar/scheduling system
- Push notifications
- Email notifications
- Advanced search and filters

## 📄 License

This project is open source and available for educational purposes.

## 👨‍💻 Development

### Code Style
- Clean, readable code
- Basic comments for complex logic
- Consistent naming conventions
- Component-based architecture

### Testing
- Manual testing recommended
- Test all user flows (registration, login, posting requests, messaging)

## 🤝 Contributing

This is an internship-ready project. Feel free to extend and improve it!

---

**Note**: Remember to change the JWT_SECRET in production and use a secure MongoDB connection string.

