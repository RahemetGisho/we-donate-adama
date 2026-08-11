const prisma = require('../prismaClient');

// Get aggregated statistics for Admin Dashboard
exports.getAdminStats = async (req, res) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalBeneficiaries = await prisma.beneficiary.count();
    const verifiedBeneficiaries = await prisma.beneficiary.count({
      where: { verified: true },
    });

    const totalRequests = await prisma.supportRequest.count();
    const pendingRequests = await prisma.supportRequest.count({
      where: { status: 'SUBMITTED' },
    });

    const totalDonations = await prisma.donation.count();

    // Calculate total money raised
    const monetarySum = await prisma.donation.aggregate({
      _sum: { amount: true },
      where: { donationType: 'MONEY' },
    });

    res.status(200).json({
      summary: {
        totalUsers,
        totalBeneficiaries,
        verifiedBeneficiaries,
        totalRequests,
        pendingRequests,
        totalDonations,
        totalFundsRaised: monetarySum._sum.amount || 0,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching dashboard statistics' });
  }
};