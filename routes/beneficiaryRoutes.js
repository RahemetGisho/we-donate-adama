const express = require('express');
const router = express.Router();
const {
  upsertBeneficiary,
  verifyBeneficiary,
  getAllBeneficiaries,
} = require('../controllers/beneficiaryController');
const authenticateToken = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

// Get all beneficiaries (Protected)
router.get('/', authenticateToken, getAllBeneficiaries);

// Create or update beneficiary details
router.post('/', authenticateToken, upsertBeneficiary);

// Verify a beneficiary (Admin action only)
router.patch(
  '/:id/verify',
  authenticateToken,
  authorizeRoles('KEBELE_ADMIN', 'WOREDA_ADMIN', 'CITY_ADMIN'),
  verifyBeneficiary
);

module.exports = router;