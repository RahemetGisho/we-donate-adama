const prisma = require('../prismaClient');

// Get all audit logs (Admin only)
exports.getAllAuditLogs = async (req, res) => {
  try {
    const logs = await prisma.auditLog.findMany({
      include: {
        user: { select: { fullName: true, email: true, role: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json(logs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching audit logs' });
  }
};

// Helper function other controllers can use to log an action
exports.logAction = async (userId, action, details = null) => {
  try {
    await prisma.auditLog.create({
      data: { userId, action, details },
    });
  } catch (error) {
    console.error('Failed to write audit log:', error);
  }
};