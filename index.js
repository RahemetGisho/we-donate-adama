const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import Route Handlers
const authRoutes = require('./routes/authRoutes');
const requestRoutes = require('./routes/requestRoutes');
const beneficiaryRoutes = require('./routes/beneficiaryRoutes');
const donationRoutes = require('./routes/donationRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const distributionRoutes = require('./routes/distributionRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const auditLogRoutes = require('./routes/auditLogRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Base / Health Check Endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'We Donate API is running',
    system: 'Adama Community Support and Charity Management System',
  });
});

// API Routes
app.use('/auth', authRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/beneficiaries', beneficiaryRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/distributions', distributionRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/audit-logs', auditLogRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);

// Global Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'An unexpected internal server error occurred' });
});

// Server Initialization
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});