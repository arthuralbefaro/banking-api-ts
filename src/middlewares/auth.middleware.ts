import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { AppError } from '../errors/app-error';
import { verifyToken } from '../utils/jwt';

export function authMiddleware(request: Request, _response: Response, next: NextFunction) {
  const authHeader = request.headers.authorization;

  if (!authHeader) {
    throw new AppError('Token não informado.', StatusCodes.UNAUTHORIZED);
  }

  const [, token] = authHeader.split(' ');

  if (!token) {
    throw new AppError('Token inválido.', StatusCodes.UNAUTHORIZED);
  }

  const payload = verifyToken(token);

  request.user = {
    userId: payload.sub,
    accountId: payload.accountId,
  };

  next();
}
