import { StatusCodes } from 'http-status-codes';
import { AppError } from '../errors/app-error';
import { userRepository } from '../repositories/user.repository';

export const userService = {
  async getProfile(userId: string) {
    const user = await userRepository.findById(userId);
    if (!user) throw new AppError('Usuário não encontrado.', StatusCodes.NOT_FOUND);

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      account: user.account
        ? {
            id: user.account.id,
            accountNumber: user.account.accountNumber,
            balance: Number(user.account.balance),
          }
        : null,
    };
  },

  async updateProfile(userId: string, data: { name?: string; email?: string }) {
    const user = await userRepository.findById(userId);
    if (!user) throw new AppError('Usuário não encontrado.', StatusCodes.NOT_FOUND);

    if (data.email && data.email !== user.email) {
      const existingEmail = await userRepository.findByEmail(data.email);
      if (existingEmail) {
        throw new AppError('E-mail já está em uso.', StatusCodes.CONFLICT);
      }
    }

    const updatedUser = await userRepository.update(userId, data);

    return {
      id: updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
    };
  },

  async deleteProfile(userId: string) {
    const user = await userRepository.findById(userId);
    if (!user) throw new AppError('Usuário não encontrado.', StatusCodes.NOT_FOUND);

    await userRepository.delete(userId);
  },
};
