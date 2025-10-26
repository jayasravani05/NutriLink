const express = require('express');
const { scanFood, getScanHistory, getScanDetails } = require('../controllers/scanController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, scanFood);
router.get('/history/:userId', protect, getScanHistory);
router.get('/:id', protect, getScanDetails);

module.exports = router;
