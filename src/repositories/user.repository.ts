import { prisma } from '../config/db';

export const userRepository = {
  findByEmail(email: string) {
    return prisma.user.findUnique({ where: { email }, include: { account: true } });
  },

  findById(id: string) {
    return prisma.user.findUnique({ where: { id }, include: { account: true } });
  },

  create(data: { name: string; email: string; passwordHash: string; accountNumber: string }) {
    return prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        passwordHash: data.passwordHash,
        account: {
          create: {
            accountNumber: data.accountNumber,
            balance: 0,
          },
        },
      },
      include: { account: true },
    });
  },

  update(id: string, data: { name?: string; email?: string }) {
    return prisma.user.update({
      where: { id },
      data,
      include: { account: true },
    });
  },

  delete(id: string) {
    return prisma.user.delete({ where: { id } });
  },
};
