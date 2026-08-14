const express = require('express');
const router = express.Router();
const {
  createDonation,
  getMyDonations,
  updateDonationStatus,
} = require('../controllers/donationController');
const authenticateToken = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

// Logged-in donor creates a donation
router.post('/', authenticateToken, createDonation);

// Logged-in donor views their donation history
router.get('/my-donations', authenticateToken, getMyDonations);

// Admin updates donation lifecycle status
router.patch(
  '/:id/status',
  authenticateToken,
  authorizeRoles('KEBELE_ADMIN', 'WOREDA_ADMIN', 'CITY_ADMIN'),
  updateDonationStatus
);

module.exports = router;
const express = require('express');
const router = express.Router();
const { 
  createDonation, 
  getMyDonations, 
  updateDonationStatus 
} = require('../controllers/donationController');
const authenticateToken = require('../middleware/authMiddleware');

// Add this route
router.get('/my-donations', authenticateToken, getMyDonations);

router.post('/', authenticateToken, createDonation);
router.patch('/:id/status', authenticateToken, updateDonationStatus);

module.exports = router;