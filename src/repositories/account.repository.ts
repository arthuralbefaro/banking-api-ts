import { prisma } from '../config/db';

export const accountRepository = {
  findById(id: string) {
    return prisma.account.findUnique({ where: { id }, include: { user: true } });
  },

  findByUserId(userId: string) {
    return prisma.account.findUnique({ where: { userId }, include: { user: true } });
  },

  findByAccountNumber(accountNumber: string) {
    return prisma.account.findUnique({ where: { accountNumber }, include: { user: true } });
  },

  getExtract(accountId: string) {
    return prisma.transaction.findMany({
      where: {
        OR: [
          { senderAccountId: accountId },
          { receiverAccountId: accountId },
        ],
      },
      orderBy: { createdAt: 'desc' },
    });
  },
};
