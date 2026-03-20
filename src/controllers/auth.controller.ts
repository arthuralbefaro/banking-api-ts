import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { loginSchema, registerSchema } from '../schemas/auth.schema';
import { authService } from '../services/auth.service';

export const authController = {
  async register(request: Request, response: Response) {
    const data = registerSchema.parse(request.body);
    const result = await authService.register(data);

    return response.status(StatusCodes.CREATED).json(result);
  },

  async login(request: Request, response: Response) {
    const data = loginSchema.parse(request.body);
    const result = await authService.login(data);

    return response.status(StatusCodes.OK).json(result);
  },
};
