const express = require('express');
const router = express.Router();
const { getAllUsers, updateUserRole } = require('../controllers/adminController');
const { authenticateToken } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

// Only CITY_ADMIN can manage user roles and view all system users
router.get('/users', authenticateToken, authorizeRoles('CITY_ADMIN'), getAllUsers);
router.patch('/users/:id/role', authenticateToken, authorizeRoles('CITY_ADMIN'), updateUserRole);

module.exports = router;