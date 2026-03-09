const express = require('express');
const { body, validationResult } = require('express-validator');
const Request = require('../models/Request');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/requests
// @desc    Create a new pet care request
// @access  Private
router.post(
  '/',
  auth,
  async (req, res) => {
    try {
      console.log('Create request - Received data:', JSON.stringify(req.body, null, 2));
      console.log('Create request - User ID:', req.user?.userId);
      
      // Manual validation for better error messages
      const validationErrors = [];
      
      // Validate pet object
      if (!req.body.pet) {
        validationErrors.push({ field: 'pet', message: 'Pet information is required' });
      } else if (!req.body.pet.name || (typeof req.body.pet.name === 'string' && req.body.pet.name.trim() === '')) {
        validationErrors.push({ field: 'pet.name', message: 'Pet name is required' });
      }
      
      // Validate dates
      if (!req.body.startDate || (typeof req.body.startDate === 'string' && req.body.startDate.trim() === '')) {
        validationErrors.push({ field: 'startDate', message: 'Start date is required' });
      }
      if (!req.body.endDate || (typeof req.body.endDate === 'string' && req.body.endDate.trim() === '')) {
        validationErrors.push({ field: 'endDate', message: 'End date is required' });
      }
      
      // Validate location
      if (!req.body.location || (typeof req.body.location === 'string' && req.body.location.trim() === '')) {
        validationErrors.push({ field: 'location', message: 'Location is required' });
      }
      
      // Validate description
      if (!req.body.description || (typeof req.body.description === 'string' && req.body.description.trim() === '')) {
        validationErrors.push({ field: 'description', message: 'Description is required' });
      }

      if (validationErrors.length > 0) {
        console.log('Validation errors:', validationErrors);
        return res.status(400).json({ 
          message: 'Validation failed',
          errors: validationErrors 
        });
      }

      // Check if user is a pet owner
      const User = require('../models/User');
      let user;
      try {
        user = await User.findById(req.user.userId);
      } catch (err) {
        console.error('Error finding user:', err);
        return res.status(400).json({ message: 'Invalid user ID' });
      }
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      if (user.role !== 'pet_owner') {
        return res.status(403).json({ message: 'Only pet owners can create requests' });
      }

      // Validate dates
      const startDate = new Date(req.body.startDate);
      const endDate = new Date(req.body.endDate);
      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        return res.status(400).json({ message: 'Invalid date format' });
      }
      if (endDate < startDate) {
        return res.status(400).json({ message: 'End date must be after start date' });
      }

      // Clean and prepare pet data
      const petData = {
        name: typeof req.body.pet.name === 'string' ? req.body.pet.name.trim() : req.body.pet.name,
        type: req.body.pet.type || 'dog',
        breed: req.body.pet.breed && typeof req.body.pet.breed === 'string' ? req.body.pet.breed.trim() : (req.body.pet.breed || ''),
        age: req.body.pet.age && req.body.pet.age !== '' ? parseInt(req.body.pet.age) : undefined,
        image: req.body.pet.image && typeof req.body.pet.image === 'string' ? req.body.pet.image.trim() : (req.body.pet.image || ''),
        specialNeeds: req.body.pet.specialNeeds && typeof req.body.pet.specialNeeds === 'string' ? req.body.pet.specialNeeds.trim() : (req.body.pet.specialNeeds || ''),
      };
      
      // Remove age if it's NaN
      if (isNaN(petData.age)) {
        delete petData.age;
      }

      const request = new Request({
        pet: petData,
        owner: req.user.userId,
        startDate,
        endDate,
        location: typeof req.body.location === 'string' ? req.body.location.trim() : req.body.location,
        description: typeof req.body.description === 'string' ? req.body.description.trim() : req.body.description,
      });

      console.log('Saving request - Pet data:', JSON.stringify(petData, null, 2));
      console.log('Saving request - Owner ID:', req.user.userId);
      console.log('Saving request - Dates:', { startDate, endDate });
      
      try {
        await request.save();
        console.log('Request saved successfully with ID:', request._id);
      } catch (saveError) {
        console.error('Error saving request to database:', saveError);
        console.error('Save error name:', saveError.name);
        console.error('Save error message:', saveError.message);
        if (saveError.errors) {
          console.error('Validation errors:', saveError.errors);
        }
        throw saveError;
      }
      
      try {
        await request.populate('owner', 'name email location');
        console.log('Request populated successfully');
      } catch (populateError) {
        console.error('Error populating request:', populateError);
        // Don't throw, just log - the request was saved
      }

      res.status(201).json(request);
    } catch (error) {
      console.error('Create request error:', error);
      console.error('Error stack:', error.stack);
      console.error('Error details:', {
        message: error.message,
        name: error.name,
        code: error.code
      });
      
      res.status(500).json({ 
        message: 'Server error',
        error: error.message,
        details: process.env.NODE_ENV === 'development' ? {
          stack: error.stack,
          name: error.name,
          code: error.code
        } : undefined
      });
    }
  }
);

// @route   GET /api/requests
// @desc    Get all requests
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { status, location, owner } = req.query;
    const query = {};

    if (status) query.status = status;
    if (location && location.trim() !== '') {
      query.location = { $regex: location, $options: 'i' };
    }
    if (owner) {
      // Handle both string and ObjectId
      try {
        const mongoose = require('mongoose');
        // Try to convert to ObjectId if it's a valid format
        if (mongoose.Types.ObjectId.isValid(owner)) {
          query.owner = owner;
        } else {
          // If not valid ObjectId, return empty results
          return res.json([]);
        }
      } catch (err) {
        // If conversion fails, return empty results
        return res.json([]);
      }
    }

    const requests = await Request.find(query)
      .populate('owner', 'name email location rating reviewCount')
      .populate('acceptedBy', 'name email location rating reviewCount')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(requests);
  } catch (error) {
    console.error('Get requests error:', error);
    res.status(500).json({ 
      message: 'Server error',
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// @route   GET /api/requests/:id
// @desc    Get request by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const request = await Request.findById(req.params.id)
      .populate('owner', 'name email location rating reviewCount bio')
      .populate('acceptedBy', 'name email location rating reviewCount bio');

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    res.json(request);
  } catch (error) {
    console.error('Get request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/requests/:id/accept
// @desc    Accept a request
// @access  Private
router.put('/:id/accept', auth, async (req, res) => {
  try {
    const User = require('../models/User');
    const user = await User.findById(req.user.userId);
    if (user.role !== 'pet_sitter') {
      return res.status(403).json({ message: 'Only pet sitters can accept requests' });
    }

    const request = await Request.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.status !== 'open') {
      return res.status(400).json({ message: 'Request is not available' });
    }

    request.status = 'accepted';
    request.acceptedBy = req.user.userId;
    await request.save();

    await request.populate('owner', 'name email');
    await request.populate('acceptedBy', 'name email');

    res.json(request);
  } catch (error) {
    console.error('Accept request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/requests/:id
// @desc    Update request
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Only owner can update
    if (request.owner.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    Object.assign(request, req.body);
    await request.save();

    await request.populate('owner', 'name email');
    await request.populate('acceptedBy', 'name email');

    res.json(request);
  } catch (error) {
    console.error('Update request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/requests/:id
// @desc    Delete request
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    // Only owner can delete
    if (request.owner.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await request.deleteOne();
    res.json({ message: 'Request deleted successfully' });
  } catch (error) {
    console.error('Delete request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

