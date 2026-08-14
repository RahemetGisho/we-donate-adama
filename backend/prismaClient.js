const { PrismaClient } = require('@prisma/client');

// Global Prisma Client Instance
const prisma = new PrismaClient();

module.exports = prisma;