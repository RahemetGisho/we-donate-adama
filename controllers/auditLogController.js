const prisma = require('../prismaClient');

/**
 * Helper function to record audit logs anywhere in the application.
 * Does not throw errors to prevent blocking primary transactions if logging fails.
 */
const logAction = async ({ userId, action, entity, entityId, details, ipAddress }) => {
  try {
    await prisma.auditLog.create({
      data: {
        userId,
        action,
        entity,
        entityId: entityId ? String(entityId) : null,
        details: details ? (typeof details === 'object' ? JSON.stringify(details) : details) : null,
        ipAddress: ipAddress || null,
      },
    });
  } catch (error) {
    console.error('Audit Log Creation Failed:', error.message);
  }
};

/**
 * Controller endpoint to fetch all audit logs for Admins.
 */
const getAuditLogs = async (req, res) => {
  try {
    const logs = await prisma.auditLog.findMany({
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            role: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch audit logs', details: error.message });
  }
};

module.exports = {
  logAction,
  getAuditLogs,
};