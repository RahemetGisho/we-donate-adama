const prisma = require('../prismaClient');

// Create a distribution record (confirm delivery of a donation)
exports.createDistribution = async (req, res) => {
  try {
    const { donationId, receivedBy, deliveredAt } = req.body;
    const confirmedBy = req.user.id;

    const donation = await prisma.donation.findUnique({
      where: { id: donationId },
    });

    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    const distribution = await prisma.distribution.create({
      data: {
        donationId,
        receivedBy,
        confirmedBy,
        deliveredAt: deliveredAt ? new Date(deliveredAt) : new Date(),
      },
    });

    await prisma.donation.update({
      where: { id: donationId },
      data: { status: 'DELIVERED' },
    });

    res.status(201).json({
      message: 'Distribution recorded successfully',
      distribution,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error creating distribution' });
  }
};

// Get all distributions
exports.getAllDistributions = async (req, res) => {
  try {
    const distributions = await prisma.distribution.findMany({
      include: {
        donation: {
          select: {
            donationType: true,
            amount: true,
            status: true,
            donor: { select: { fullName: true, email: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json(distributions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching distributions' });
  }
};