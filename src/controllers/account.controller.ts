import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { accountService } from '../services/account.service';

export const accountController = {
  async getMyAccount(request: Request, response: Response) {
    const result = await accountService.getMyAccount(request.user!.userId);
    return response.status(StatusCodes.OK).json(result);
  },

  async getBalance(request: Request, response: Response) {
    const result = await accountService.getBalance(request.user!.accountId);
    return response.status(StatusCodes.OK).json(result);
  },

  async getExtract(request: Request, response: Response) {
    const result = await accountService.getExtract(request.user!.accountId);
    return response.status(StatusCodes.OK).json(result);
  },
};
