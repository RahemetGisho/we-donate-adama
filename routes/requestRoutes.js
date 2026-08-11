const express = require('express');
const router = express.Router();
const { 
  createRequest, 
  getAllRequests, 
  getRequestById, 
  updateRequestStatus 
} = require('../controllers/requestController');
const authenticateToken = require('../middleware/authMiddleware');

// Public routes
router.get('/', getAllRequests);
router.get('/:id', getRequestById);

// Protected routes
router.post('/', authenticateToken, createRequest);
router.patch('/:id/status', authenticateToken, updateRequestStatus);

module.exports = router;