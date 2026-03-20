import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('12345678', 10);

  const user = await prisma.user.upsert({
    where: { email: 'demo@bank.com' },
    update: {},
    create: {
      name: 'Demo User',
      email: 'demo@bank.com',
      passwordHash,
      account: {
        create: {
          accountNumber: '100001',
          balance: 1000,
        },
      },
    },
    include: { account: true },
  });

  console.log('Seed executado com sucesso!');
  console.log({
    email: user.email,
    senha: '12345678',
    conta: user.account?.accountNumber,
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
