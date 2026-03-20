import { StatusCodes } from 'http-status-codes';
import { AppError } from '../errors/app-error';
import { accountRepository } from '../repositories/account.repository';
import { transactionRepository } from '../repositories/transaction.repository';

export const transactionService = {
  async deposit(accountId: string, amount: number, description?: string) {
    try {
      const result = await transactionRepository.deposit(accountId, amount, description);
      return {
        message: 'Depósito realizado com sucesso.',
        balance: Number(result.updatedAccount.balance),
        transactionId: result.transaction.id,
      };
    } catch (error) {
      throw new AppError(
        error instanceof Error ? error.message : 'Erro ao realizar depósito.',
        StatusCodes.BAD_REQUEST,
      );
    }
  },

  async withdraw(accountId: string, amount: number, description?: string) {
    try {
      const result = await transactionRepository.withdraw(accountId, amount, description);
      return {
        message: 'Saque realizado com sucesso.',
        balance: Number(result.updatedAccount.balance),
        transactionId: result.transaction.id,
      };
    } catch (error) {
      throw new AppError(
        error instanceof Error ? error.message : 'Erro ao realizar saque.',
        StatusCodes.BAD_REQUEST,
      );
    }
  },

  async transfer(senderAccountId: string, receiverAccountNumber: string, amount: number, description?: string) {
    const receiver = await accountRepository.findByAccountNumber(receiverAccountNumber);
    if (!receiver) {
      throw new AppError('Conta de destino não encontrada.', StatusCodes.NOT_FOUND);
    }

    try {
      const transaction = await transactionRepository.transfer(senderAccountId, receiver.id, amount, description);
      const updatedSender = await accountRepository.findById(senderAccountId);

      return {
        message: 'Transferência realizada com sucesso.',
        balance: Number(updatedSender?.balance || 0),
        transactionId: transaction.id,
      };
    } catch (error) {
      throw new AppError(
        error instanceof Error ? error.message : 'Erro ao realizar transferência.',
        StatusCodes.BAD_REQUEST,
      );
    }
  },
};
