import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { updateUserSchema } from '../schemas/user.schema';
import { userService } from '../services/user.service';

export const userController = {
  async getMe(request: Request, response: Response) {
    const result = await userService.getProfile(request.user!.userId);
    return response.status(StatusCodes.OK).json(result);
  },

  async updateMe(request: Request, response: Response) {
    const data = updateUserSchema.parse(request.body);
    const result = await userService.updateProfile(request.user!.userId, data);
    return response.status(StatusCodes.OK).json(result);
  },

  async deleteMe(request: Request, response: Response) {
    await userService.deleteProfile(request.user!.userId);
    return response.status(StatusCodes.NO_CONTENT).send();
  },
};
