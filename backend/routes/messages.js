const express = require('express');
const { body, validationResult } = require('express-validator');
const Message = require('../models/Message');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/messages
// @desc    Send a message
// @access  Private
router.post(
  '/',
  auth,
  [
    body('receiver').notEmpty().withMessage('Receiver ID is required'),
    body('content').notEmpty().withMessage('Message content is required'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { receiver, request, content } = req.body;

      const message = new Message({
        sender: req.user.userId,
        receiver,
        request,
        content,
      });

      await message.save();
      await message.populate('sender', 'name profileImage');
      await message.populate('receiver', 'name profileImage');

      res.status(201).json(message);
    } catch (error) {
      console.error('Send message error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// @route   GET /api/messages
// @desc    Get messages for current user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { conversationWith } = req.query;

    let query = {
      $or: [
        { sender: req.user.userId },
        { receiver: req.user.userId },
      ],
    };

    if (conversationWith) {
      query = {
        $or: [
          { sender: req.user.userId, receiver: conversationWith },
          { sender: conversationWith, receiver: req.user.userId },
        ],
      };
    }

    const messages = await Message.find(query)
      .populate('sender', 'name profileImage')
      .populate('receiver', 'name profileImage')
      .sort({ createdAt: 1 })
      .limit(100);

    res.json(messages);
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/messages/:id/read
// @desc    Mark message as read
// @access  Private
router.put('/:id/read', auth, async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    // Only receiver can mark as read
    if (message.receiver.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    message.read = true;
    await message.save();

    res.json(message);
  } catch (error) {
    console.error('Mark message read error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

