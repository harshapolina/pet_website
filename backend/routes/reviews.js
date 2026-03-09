const express = require('express');
const { body, validationResult } = require('express-validator');
const Review = require('../models/Review');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/reviews
// @desc    Create a review
// @access  Private
router.post(
  '/',
  auth,
  [
    body('reviewed').notEmpty().withMessage('Reviewed user ID is required'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { reviewed, request, rating, comment } = req.body;

      // Can't review yourself
      if (req.user.userId === reviewed) {
        return res.status(400).json({ message: 'Cannot review yourself' });
      }

      const review = new Review({
        reviewer: req.user.userId,
        reviewed,
        request,
        rating,
        comment,
      });

      await review.save();

      // Update user rating
      const reviews = await Review.find({ reviewed });
      const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

      await User.findByIdAndUpdate(reviewed, {
        rating: Math.round(avgRating * 10) / 10,
        reviewCount: reviews.length,
      });

      await review.populate('reviewer', 'name');
      await review.populate('reviewed', 'name');

      res.status(201).json(review);
    } catch (error) {
      console.error('Create review error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   GET /api/reviews/:userId
// @desc    Get reviews for a user
// @access  Public
router.get('/:userId', async (req, res) => {
  try {
    const reviews = await Review.find({ reviewed: req.params.userId })
      .populate('reviewer', 'name profileImage')
      .sort({ createdAt: -1 })
      .limit(20);

    res.json(reviews);
  } catch (error) {
    console.error('Get reviews error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

