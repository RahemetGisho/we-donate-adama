const prisma = require('../prismaClient');

// Create a new donation (Donor action)
exports.createDonation = async (req, res) => {
  try {
    const { requestId, donationType, amount, itemDescription, serviceDetails } = req.body;
    const donorId = req.user.id;

    // Verify support request exists
    const request = await prisma.supportRequest.findUnique({
      where: { id: requestId },
    });

    if (!request) {
      return res.status(404).json({ message: 'Support request not found' });
    }

    const donation = await prisma.donation.create({
      data: {
        donorId,
        requestId,
        donationType, // 'MONEY', 'PHYSICAL_ITEM', or 'SERVICE'
        amount: amount ? parseFloat(amount) : null,
        itemDescription,
        serviceDetails,
        status: 'PENDING',
      },
    });

    res.status(201).json({
      message: 'Donation recorded successfully',
      donation,
    });
  } catch (error) {
    console.error('Error creating donation:', error);
    res.status(500).json({ message: 'Server error creating donation' });
  }
};

// Get donations by logged-in donor
exports.getMyDonations = async (req, res) => {
  try {
    const donorId = req.user.id;

    const donations = await prisma.donation.findMany({
      where: { donorId },
      include: {
        request: {
          select: { title: true, status: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json(donations);
  } catch (error) {
    console.error('Error fetching my donations:', error);
    res.status(500).json({ message: 'Server error fetching user donations' });
  }
};

// Update donation status (Admin action) and auto-update raisedAmount atomically
exports.updateDonationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Fetch existing donation
    const existingDonation = await prisma.donation.findUnique({
      where: { id },
    });

    if (!existingDonation) {
      return res.status(404).json({ message: 'Donation not found' });
    }

    const shouldIncrement =
      status === 'CONFIRMED' &&
      existingDonation.status !== 'CONFIRMED' &&
      existingDonation.donationType === 'MONEY' &&
      existingDonation.amount > 0;

    // Execute updates in a transaction
    const [updatedDonation] = await prisma.$transaction(async (tx) => {
      // 1. Update donation status
      const updated = await tx.donation.update({
        where: { id },
        data: { status },
      });

      // 2. Increment raisedAmount if conditions pass
      if (shouldIncrement) {
        await tx.supportRequest.update({
          where: { id: existingDonation.requestId },
          data: {
            raisedAmount: {
              increment: parseFloat(existingDonation.amount),
            },
          },
        });
      }

      return [updated];
    });

    res.status(200).json({
      message: 'Donation status updated successfully',
      donation: updatedDonation,
    });
  } catch (error) {
    console.error('Error updating donation status:', error);
    res.status(500).json({ message: 'Server error updating donation status' });
  }
};