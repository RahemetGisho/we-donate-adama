const prisma = require('../prismaClient');
const bcrypt = require('bcryptjs');
const { logAction } = require('./auditLogController');

// Get current user profile
const getProfile = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        email: true,
        fullName: true,
        phoneNumber: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile', details: error.message });
  }
};

// Update current user profile
const updateProfile = async (req, res) => {
  try {
    const { fullName, phoneNumber, password } = req.body;
    const updateData = {};

    if (fullName) updateData.fullName = fullName;
    if (phoneNumber) updateData.phoneNumber = phoneNumber;

    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user.id },
      data: updateData,
      select: {
        id: true,
        email: true,
        fullName: true,
        phoneNumber: true,
        role: true,
        updatedAt: true,
      },
    });

    // Record the profile update in audit log
    await logAction({
      userId: req.user.id,
      action: 'UPDATE_PROFILE',
      entity: 'User',
      entityId: req.user.id,
      details: { updatedFields: Object.keys(updateData) },
      ipAddress: req.ip,
    });

    res.json({ message: 'Profile updated successfully', user: updatedUser });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update profile', details: error.message });
  }
};

module.exports = {
  getProfile,
  updateProfile,
};