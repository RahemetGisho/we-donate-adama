const prisma = require('../prismaClient');

// Create a new Support Request
exports.createRequest = async (req, res) => {
  try {
    const { title, description, category, amountNeeded } = req.body;
    const userId = req.user.id; // Get user ID from authenticated token

    // Check if beneficiary profile exists for this user
    let beneficiary = await prisma.beneficiary.findUnique({
      where: { userId },
    });

    // Automatically create a basic beneficiary record if it doesn't exist yet
    if (!beneficiary) {
      beneficiary = await prisma.beneficiary.create({
        data: {
          userId,
          fullName: req.user.name || 'Anonymous Beneficiary',
        },
      });
    }

    const newRequest = await prisma.supportRequest.create({
      data: {
        beneficiaryId: beneficiary.id,
        title,
        description,
        category,
        targetAmount: parseFloat(amountNeeded),
        status: 'SUBMITTED',
      },
    });

    res.status(201).json({
      message: 'Support request created successfully',
      request: newRequest,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error creating request' });
  }
};

// Get all Support Requests
exports.getAllRequests = async (req, res) => {
  try {
    const requests = await prisma.supportRequest.findMany({
      include: {
        beneficiary: {
          select: { fullName: true, location: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json(requests);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching requests' });
  }
};
// Get a single Support Request by ID
exports.getRequestById = async (req, res) => {
  try {
    const { id } = req.params;

    const request = await prisma.supportRequest.findUnique({
      where: { id },
      include: {
        beneficiary: {
          select: { fullName: true, location: true },
        },
      },
    });

    if (!request) {
      return res.status(404).json({ message: 'Support request not found' });
    }

    res.status(200).json(request);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching request details' });
  }
};
// Update support request status (Admin action)
exports.updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // Expects 'APPROVED' or 'REJECTED'

    const allowedStatuses = ['APPROVED', 'REJECTED'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: `Invalid status. Allowed values: ${allowedStatuses.join(', ')}`,
      });
    }

    const existingRequest = await prisma.supportRequest.findUnique({
      where: { id },
    });

    if (!existingRequest) {
      return res.status(404).json({ message: 'Support request not found' });
    }

    const updatedRequest = await prisma.supportRequest.update({
      where: { id },
      data: { status },
    });

    res.status(200).json({
      message: `Support request ${status.toLowerCase()} successfully`,
      request: updatedRequest,
    });
  } catch (error) {
    console.error('Error updating request status:', error);
    res.status(500).json({ message: 'Server error updating request status' });
  }
};