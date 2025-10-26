const Scan = require('../models/Scan');
const User = require('../models/User');
const { extractTextFromImage } = require('../utils/ocrService');
const { parseNutritionInfo } = require('../utils/nutritionService');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'scan-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files (jpeg, jpg, png) are allowed'));
    }
  }
}).single('image');

/**
 * @desc    Scan food label and extract nutrition info
 * @route   POST /api/scan
 * @access  Private
 */
const scanFood = async (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload an image file'
      });
    }

    try {
      const imagePath = req.file.path;
      const imageUrl = `/uploads/${req.file.filename}`;

      // Extract text from image using OCR
      console.log('📸 Processing image:', req.file.filename);
      const ocrText = await extractTextFromImage(imagePath);

      // Parse nutrition information
      console.log('🔬 Parsing nutrition data...');
      const nutritionData = parseNutritionInfo(ocrText);

      // Save scan to database
      const scan = await Scan.create({
        userId: req.user._id,
        imageUrl,
        ocrText,
        nutritionData
      });

      // Update user stats
      await User.findByIdAndUpdate(req.user._id, {
        $inc: { 'stats.scansCompleted': 1, 'stats.impactScore': 2 }
      });

      console.log('✅ Scan completed successfully');

      res.status(201).json({
        success: true,
        message: 'Food scanned successfully',
        data: {
          scan: {
            id: scan._id,
            imageUrl: scan.imageUrl,
            nutritionData: scan.nutritionData,
            scanDate: scan.scanDate
          }
        }
      });
    } catch (error) {
      console.error('❌ Scan error:', error);
      
      // Clean up uploaded file on error
      if (req.file && req.file.path) {
        fs.unlinkSync(req.file.path);
      }

      res.status(500).json({
        success: false,
        message: 'Error processing scan',
        error: error.message
      });
    }
  });
};

/**
 * @desc    Get scan history for user
 * @route   GET /api/history/:userId
 * @access  Private
 */
const getScanHistory = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Check if user is requesting their own history or is admin
    if (userId !== req.user._id.toString() && req.user.userType !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this history'
      });
    }

    const scans = await Scan.find({ userId })
      .sort({ scanDate: -1 })
      .select('-ocrText'); // Exclude raw OCR text from response

    res.status(200).json({
      success: true,
      count: scans.length,
      data: scans
    });
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching scan history',
      error: error.message
    });
  }
};

/**
 * @desc    Get single scan details
 * @route   GET /api/scan/:id
 * @access  Private
 */
const getScanDetails = async (req, res) => {
  try {
    const scan = await Scan.findById(req.params.id);

    if (!scan) {
      return res.status(404).json({
        success: false,
        message: 'Scan not found'
      });
    }

    // Check if user owns the scan or is admin
    if (scan.userId.toString() !== req.user._id.toString() && req.user.userType !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this scan'
      });
    }

    res.status(200).json({
      success: true,
      data: scan
    });
  } catch (error) {
    console.error('Get scan details error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching scan details',
      error: error.message
    });
  }
};

module.exports = { scanFood, getScanHistory, getScanDetails };
