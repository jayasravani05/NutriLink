const express = require('express');
const {
  createDonation,
  getDonations,
  getMyDonations,
  updateDonation,
  deleteDonation,
  claimDonation
} = require('../controllers/donationController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, createDonation);
router.get('/', getDonations);
router.get('/my-donations', protect, getMyDonations);
router.put('/:id', protect, updateDonation);
router.delete('/:id', protect, deleteDonation);
router.post('/:id/claim', protect, claimDonation);

module.exports = router;
