const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Hash a default password for test users
  const hashedPassword = await bcrypt.hash('Password123!', 10);

  // 1. Seed System Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@wedonate.org' },
    update: {},
    create: {
      email: 'admin@wedonate.org',
      password: hashedPassword,
      fullName: 'City Admin User',
      role: 'CITY_ADMIN',
      phone: '+251911000000',
    },
  });

  // 2. Seed Kebele Admin
  const kebeleAdmin = await prisma.user.upsert({
    where: { email: 'kebele.admin@wedonate.org' },
    update: {},
    create: {
      email: 'kebele.admin@wedonate.org',
      password: hashedPassword,
      fullName: 'Kebele Officer',
      role: 'KEBELE_ADMIN',
      phone: '+251911000001',
    },
  });

  // 3. Seed Donor User
  const donor = await prisma.user.upsert({
    where: { email: 'donor@gmail.com' },
    update: {},
    create: {
      email: 'donor@gmail.com',
      password: hashedPassword,
      fullName: 'Abebe Bikila',
      role: 'DONOR',
      phone: '+251911223344',
    },
  });

  // 4. Seed Beneficiary User & Profile
  const beneficiaryUser = await prisma.user.upsert({
    where: { email: 'beneficiary@gmail.com' },
    update: {},
    create: {
      email: 'beneficiary@gmail.com',
      password: hashedPassword,
      fullName: 'Chaltu Kebede',
      role: 'BENEFICIARY',
      phone: '+251922334455',
    },
  });

  const beneficiaryProfile = await prisma.beneficiary.upsert({
    where: { userId: beneficiaryUser.id },
    update: {},
    create: {
      userId: beneficiaryUser.id,
      fullName: 'Chaltu Kebede',
      age: 34,
      householdSize: 4,
      kebele: 'Kebele 04',
      woreda: 'Adama Central',
      location: 'Adama',
      verified: true,
      verifiedById: kebeleAdmin.id,
    },
  });

  // 5. Seed Support Request
  const supportRequest = await prisma.supportRequest.create({
    data: {
      beneficiaryId: beneficiaryProfile.id,
      title: 'Medical Assistance for Eye Surgery',
      description: 'Urgent funding needed for cataract surgery treatment.',
      category: 'Health',
      targetAmount: 15000,
      raisedAmount: 0,
      status: 'APPROVED',
    },
  });

  console.log('✅ Seeding completed successfully!');
  console.log({
    admin: admin.email,
    donor: donor.email,
    beneficiary: beneficiaryUser.email,
    requestId: supportRequest.id,
  });
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });