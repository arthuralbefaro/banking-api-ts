import { StatusCodes } from 'http-status-codes';
import { AppError } from '../errors/app-error';
import { accountRepository } from '../repositories/account.repository';

export const accountService = {
  async getMyAccount(userId: string) {
    const account = await accountRepository.findByUserId(userId);
    if (!account) throw new AppError('Conta não encontrada.', StatusCodes.NOT_FOUND);

    return {
      id: account.id,
      accountNumber: account.accountNumber,
      balance: Number(account.balance),
      user: {
        id: account.user.id,
        name: account.user.name,
        email: account.user.email,
      },
    };
  },

  async getBalance(accountId: string) {
    const account = await accountRepository.findById(accountId);
    if (!account) throw new AppError('Conta não encontrada.', StatusCodes.NOT_FOUND);

    return {
      accountNumber: account.accountNumber,
      balance: Number(account.balance),
    };
  },

  async getExtract(accountId: string) {
    const account = await accountRepository.findById(accountId);
    if (!account) throw new AppError('Conta não encontrada.', StatusCodes.NOT_FOUND);

    const transactions = await accountRepository.getExtract(accountId);

    return transactions.map((transaction) => ({
      id: transaction.id,
      type: transaction.type,
      amount: Number(transaction.amount),
      senderAccountId: transaction.senderAccountId,
      receiverAccountId: transaction.receiverAccountId,
      description: transaction.description,
      createdAt: transaction.createdAt,
    }));
  },
};
