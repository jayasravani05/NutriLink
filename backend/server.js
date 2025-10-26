require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

// Import routes
const authRoutes = require('./routes/auth');
const donationRoutes = require('./routes/donations');
const scanRoutes = require('./routes/scan');

// Initialize app
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/scan', scanRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'NutriLink API is running!',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to NutriLink API',
    version: '1.0.0',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        me: 'GET /api/auth/me'
      },
      donations: {
        create: 'POST /api/donations',
        getAll: 'GET /api/donations',
        getNearby: 'GET /api/donations?near=lat,lng',
        getMyDonations: 'GET /api/donations/my-donations',
        update: 'PUT /api/donations/:id',
        delete: 'DELETE /api/donations/:id',
        claim: 'POST /api/donations/:id/claim'
      },
      scan: {
        scanFood: 'POST /api/scan',
        getHistory: 'GET /api/scan/history/:userId',
        getDetails: 'GET /api/scan/:id'
      }
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════╗
║                                           ║
║      🌱 NutriLink API Server 🌱           ║
║                                           ║
║  Server running on port ${PORT}            ║
║  Environment: ${process.env.NODE_ENV || 'development'}                  ║
║  API URL: http://localhost:${PORT}         ║
║                                           ║
╚═══════════════════════════════════════════╝
  `);
});

module.exports = app;
