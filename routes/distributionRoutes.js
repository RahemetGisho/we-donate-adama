const express = require('express');
const router = express.Router();
const {
  createDistribution,
  getAllDistributions,
} = require('../controllers/distributionController');
const authenticateToken = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

// Admin confirms a delivery
router.post(
  '/',
  authenticateToken,
  authorizeRoles('KEBELE_ADMIN', 'WOREDA_ADMIN', 'CITY_ADMIN'),
  createDistribution
);

// View all distributions
router.get(
  '/',
  authenticateToken,
  authorizeRoles('KEBELE_ADMIN', 'WOREDA_ADMIN', 'CITY_ADMIN'),
  getAllDistributions
);

module.exports = router;