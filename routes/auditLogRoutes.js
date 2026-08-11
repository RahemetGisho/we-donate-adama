const express = require('express');
const router = express.Router();
const { getAllAuditLogs } = require('../controllers/auditLogController');
const authenticateToken = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

router.get(
  '/',
  authenticateToken,
  authorizeRoles('CITY_ADMIN', 'SYSTEM_ADMIN'),
  getAllAuditLogs
);

module.exports = router;