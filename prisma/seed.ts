import { PrismaClient } from '../src/generated/prisma/client';  // Adjust path
import { PrismaPg } from '@prisma/adapter-pg';                  // Use the proper adapter
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();  // Load .env variables

// Initialize Prisma client with adapter
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,  // Make sure DATABASE_URL is set in .env
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const executedSeeds: string[] = [];

  await seedAdmin();

  console.log('Seed completed:', executedSeeds);

  async function seedAdmin() {
    const seedName = 'seedAdmin';

    const existing = await prisma.user.findFirst({
      where: { role: 'ADMIN', isDeleted: false },
    });

    if (existing) {
      console.log('Admin already exists. Skipping.');
      executedSeeds.push(seedName);
      return;
    }

    const email = process.env.ADMIN_EMAIL;
    const password = process.env.DEMO_PASSWORD;

    if (!email || !password) {
      throw new Error('ADMIN_EMAIL or ADMIN_PASSWORD is not set in .env');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role: 'ADMIN',
        isActive: true,
        isProfileCompleted: true,
      },
    });

    console.log('Admin user created.');
    executedSeeds.push(seedName);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
