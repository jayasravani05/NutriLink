const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  donorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  donorName: {
    type: String,
    required: true
  },
  foodItem: {
    type: String,
    required: [true, 'Please provide food item name'],
    trim: true
  },
  quantity: {
    type: String,
    required: [true, 'Please provide quantity']
  },
  category: {
    type: String,
    enum: ['Vegetables', 'Fruits', 'Grains', 'Dairy', 'Bakery', 'Prepared Food', 'Other'],
    required: true
  },
  tags: {
    type: [String],
    default: []
  },
  expiryDate: {
    type: Date,
    required: [true, 'Please provide expiry date']
  },
  pickupAddress: {
    type: String,
    required: [true, 'Please provide pickup address']
  },
  location: {
    type: {
      type: String,
      default: 'Point',
      enum: ['Point']
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    },
    address: String,
    city: String,
    state: String,
    pincode: String
  },
  imageUrl: {
    type: String
  },
  status: {
    type: String,
    enum: ['available', 'claimed', 'completed', 'deleted'],
    default: 'available'
  },
  claimedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  claimedAt: {
    type: Date
  },
  deleteReason: {
    type: String,
    enum: ['completed', 'expired', 'mistake']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create geospatial index for location-based queries
donationSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Donation', donationSchema);
