const express = require('express');
const router = express.Router();
const { getAdminStats } = require('../controllers/dashboardController');
const authenticateToken = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

// Get overall platform metrics (Protected, Admins only)
router.get(
  '/stats',
  authenticateToken,
  authorizeRoles('KEBELE_ADMIN', 'WOREDA_ADMIN', 'CITY_ADMIN', 'SYSTEM_ADMIN'),
  getAdminStats
);

module.exports = router;