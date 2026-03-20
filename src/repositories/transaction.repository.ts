import { Prisma } from '@prisma/client';
import { prisma } from '../config/db';

export const transactionRepository = {
  async deposit(accountId: string, amount: number, description?: string) {
    return prisma.$transaction(async (tx) => {
      const account = await tx.account.findUnique({ where: { id: accountId } });
      if (!account) throw new Error('Conta não encontrada.');

      const updatedAccount = await tx.account.update({
        where: { id: accountId },
        data: {
          balance: new Prisma.Decimal(account.balance).plus(amount),
        },
      });

      const transaction = await tx.transaction.create({
        data: {
          type: 'DEPOSIT',
          amount,
          receiverAccountId: accountId,
          description,
        },
      });

      return { updatedAccount, transaction };
    });
  },

  async withdraw(accountId: string, amount: number, description?: string) {
    return prisma.$transaction(async (tx) => {
      const account = await tx.account.findUnique({ where: { id: accountId } });
      if (!account) throw new Error('Conta não encontrada.');
      if (Number(account.balance) < amount) throw new Error('Saldo insuficiente.');

      const updatedAccount = await tx.account.update({
        where: { id: accountId },
        data: {
          balance: new Prisma.Decimal(account.balance).minus(amount),
        },
      });

      const transaction = await tx.transaction.create({
        data: {
          type: 'WITHDRAW',
          amount,
          senderAccountId: accountId,
          description,
        },
      });

      return { updatedAccount, transaction };
    });
  },

  async transfer(senderAccountId: string, receiverAccountId: string, amount: number, description?: string) {
    return prisma.$transaction(async (tx) => {
      const sender = await tx.account.findUnique({ where: { id: senderAccountId } });
      const receiver = await tx.account.findUnique({ where: { id: receiverAccountId } });

      if (!sender || !receiver) throw new Error('Conta de origem ou destino não encontrada.');
      if (sender.id === receiver.id) throw new Error('Não é permitido transferir para a mesma conta.');
      if (Number(sender.balance) < amount) throw new Error('Saldo insuficiente.');

      await tx.account.update({
        where: { id: sender.id },
        data: {
          balance: new Prisma.Decimal(sender.balance).minus(amount),
        },
      });

      await tx.account.update({
        where: { id: receiver.id },
        data: {
          balance: new Prisma.Decimal(receiver.balance).plus(amount),
        },
      });

      return tx.transaction.create({
        data: {
          type: 'TRANSFER',
          amount,
          senderAccountId,
          receiverAccountId,
          description,
        },
      });
    });
  },
};
