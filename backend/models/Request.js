const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  pet: {
    name: { type: String, required: true },
    type: { type: String, default: 'dog' },
    breed: { type: String, default: '' },
    age: { type: Number, default: undefined },
    image: { type: String, default: '' },
    specialNeeds: { type: String, default: '' },
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
    maxlength: 1000,
  },
  status: {
    type: String,
    enum: ['open', 'pending', 'accepted', 'completed', 'cancelled'],
    default: 'open',
  },
  acceptedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Request', requestSchema);

