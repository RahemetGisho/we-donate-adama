const prisma = require('../prismaClient');

// Register or update beneficiary profile (Admin or self)
exports.upsertBeneficiary = async (req, res) => {
  try {
    const { userId, fullName, age, householdSize, location, documentUrl } = req.body;

    const beneficiary = await prisma.beneficiary.upsert({
      where: { userId },
      update: { fullName, age, householdSize, location, documentUrl },
      create: { userId, fullName, age, householdSize, location, documentUrl },
    });

    res.status(200).json({
      message: 'Beneficiary profile saved successfully',
      beneficiary,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error saving beneficiary profile' });
  }
};

// Verify beneficiary (Kebele/Woreda Admin action)
exports.verifyBeneficiary = async (req, res) => {
  try {
    const { id } = req.params; // beneficiary id
    const adminId = req.user.id;

    const updatedBeneficiary = await prisma.beneficiary.update({
      where: { id },
      data: {
        verified: true,
        verifiedById: adminId,
      },
    });

    res.status(200).json({
      message: 'Beneficiary verified successfully',
      beneficiary: updatedBeneficiary,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error verifying beneficiary' });
  }
};

// Get all beneficiaries (Admin view)
exports.getAllBeneficiaries = async (req, res) => {
  try {
    const beneficiaries = await prisma.beneficiary.findMany({
      include: {
        user: { select: { email: true, role: true } },
        supportRequests: true,
      },
    });

    res.status(200).json(beneficiaries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error fetching beneficiaries' });
  }
};