const express = require('express');
const router = express.Router();
const {
  createNotification,
  getMyNotifications,
  markAsRead,
} = require('../controllers/notificationController');
const authenticateToken = require('../middleware/authMiddleware');

// Create a notification (system/admin use)
router.post('/', authenticateToken, createNotification);

// Get my notifications
router.get('/my-notifications', authenticateToken, getMyNotifications);

// Mark a notification as read
router.patch('/:id/read', authenticateToken, markAsRead);

module.exports = router;