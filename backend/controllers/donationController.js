const Donation = require('../models/Donation');
const User = require('../models/User');
const { sortDonationsByProximity } = require('../utils/geoService');

/**
 * @desc    Create new donation
 * @route   POST /api/donations
 * @access  Private
 */
const createDonation = async (req, res) => {
  try {
    const {
      foodItem,
      quantity,
      category,
      tags,
      expiryDate,
      pickupAddress,
      location
    } = req.body;

    const donation = await Donation.create({
      donorId: req.user._id,
      donorName: req.user.email,
      foodItem,
      quantity,
      category,
      tags: tags || [],
      expiryDate,
      pickupAddress,
      location: {
        type: 'Point',
        coordinates: location.coordinates || [77.5946, 12.9716], // Use provided coords or default
        address: location.address,
        city: location.city,
        state: location.state,
        pincode: location.pincode
      },
      status: 'available'
    });

    // Update user stats
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { 'stats.mealsDonated': 1, 'stats.impactScore': 10 }
    });

    res.status(201).json({
      success: true,
      message: 'Donation created successfully',
      data: donation
    });
  } catch (error) {
    console.error('Create donation error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating donation',
      error: error.message
    });
  }
};

/**
 * @desc    Get all donations or filter by location
 * @route   GET /api/donations?near=lat,lng
 * @access  Public
 */
const getDonations = async (req, res) => {
  try {
    const { near, status = 'available' } = req.query;

    let donations;

    if (near) {
      const [lat, lng] = near.split(',').map(Number);
      
      // Get all available donations
      donations = await Donation.find({ status });
      
      // Sort by proximity
      donations = sortDonationsByProximity(donations, lat, lng);
    } else {
      // Get all donations
      donations = await Donation.find({ status })
        .sort({ createdAt: -1 });
    }

    res.status(200).json({
      success: true,
      count: donations.length,
      data: donations
    });
  } catch (error) {
    console.error('Get donations error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching donations',
      error: error.message
    });
  }
};

/**
 * @desc    Get user's donations
 * @route   GET /api/donations/my-donations
 * @access  Private
 */
const getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ donorId: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: donations.length,
      data: donations
    });
  } catch (error) {
    console.error('Get my donations error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching your donations',
      error: error.message
    });
  }
};

/**
 * @desc    Update donation
 * @route   PUT /api/donations/:id
 * @access  Private
 */
const updateDonation = async (req, res) => {
  try {
    let donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found'
      });
    }

    // Check if user owns the donation
    if (donation.donorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this donation'
      });
    }

    donation = await Donation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Donation updated successfully',
      data: donation
    });
  } catch (error) {
    console.error('Update donation error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating donation',
      error: error.message
    });
  }
};

/**
 * @desc    Delete donation
 * @route   DELETE /api/donations/:id
 * @access  Private
 */
const deleteDonation = async (req, res) => {
  try {
    const { deleteReason } = req.body;
    
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found'
      });
    }

    // Check if user owns the donation
    if (donation.donorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this donation'
      });
    }

    // Soft delete - mark as deleted with reason
    donation.status = 'deleted';
    donation.deleteReason = deleteReason;
    await donation.save();

    res.status(200).json({
      success: true,
      message: 'Donation deleted successfully'
    });
  } catch (error) {
    console.error('Delete donation error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting donation',
      error: error.message
    });
  }
};

/**
 * @desc    Claim donation
 * @route   POST /api/donations/:id/claim
 * @access  Private
 */
const claimDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: 'Donation not found'
      });
    }

    if (donation.status !== 'available') {
      return res.status(400).json({
        success: false,
        message: 'Donation is not available'
      });
    }

    donation.status = 'claimed';
    donation.claimedBy = req.user._id;
    donation.claimedAt = Date.now();
    await donation.save();

    // Update user stats
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { 'stats.mealsReceived': 1, 'stats.impactScore': 5, 'stats.peopleHelped': 1 }
    });

    res.status(200).json({
      success: true,
      message: 'Donation claimed successfully',
      data: donation
    });
  } catch (error) {
    console.error('Claim donation error:', error);
    res.status(500).json({
      success: false,
      message: 'Error claiming donation',
      error: error.message
    });
  }
};

module.exports = {
  createDonation,
  getDonations,
  getMyDonations,
  updateDonation,
  deleteDonation,
  claimDonation
};
