import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import {
  depositSchema,
  transferSchema,
  withdrawSchema,
} from '../schemas/transaction.schema';
import { transactionService } from '../services/transaction.service';

export const transactionController = {
  async deposit(request: Request, response: Response) {
    const data = depositSchema.parse(request.body);
    const result = await transactionService.deposit(
      request.user!.accountId,
      data.amount,
      data.description,
    );

    return response.status(StatusCodes.OK).json(result);
  },

  async withdraw(request: Request, response: Response) {
    const data = withdrawSchema.parse(request.body);
    const result = await transactionService.withdraw(
      request.user!.accountId,
      data.amount,
      data.description,
    );

    return response.status(StatusCodes.OK).json(result);
  },

  async transfer(request: Request, response: Response) {
    const data = transferSchema.parse(request.body);
    const result = await transactionService.transfer(
      request.user!.accountId,
      data.receiverAccountNumber,
      data.amount,
      data.description,
    );

    return response.status(StatusCodes.OK).json(result);
  },
};
