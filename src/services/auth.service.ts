import bcrypt from 'bcrypt';
import { StatusCodes } from 'http-status-codes';
import { AppError } from '../errors/app-error';
import { userRepository } from '../repositories/user.repository';
import { generateAccountNumber } from '../utils/generateAccountNumber';
import { signToken } from '../utils/jwt';

export const authService = {
  async register(data: { name: string; email: string; password: string }) {
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new AppError('E-mail já cadastrado.', StatusCodes.CONFLICT);
    }

    const passwordHash = await bcrypt.hash(data.password, 10);
    const accountNumber = generateAccountNumber();

    const user = await userRepository.create({
      name: data.name,
      email: data.email,
      passwordHash,
      accountNumber,
    });

    const token = signToken({
      sub: user.id,
      accountId: user.account!.id,
    });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        accountNumber: user.account?.accountNumber,
      },
      token,
    };
  },

  async login(data: { email: string; password: string }) {
    const user = await userRepository.findByEmail(data.email);
    if (!user) {
      throw new AppError('Credenciais inválidas.', StatusCodes.UNAUTHORIZED);
    }

    const passwordMatch = await bcrypt.compare(data.password, user.passwordHash);
    if (!passwordMatch) {
      throw new AppError('Credenciais inválidas.', StatusCodes.UNAUTHORIZED);
    }

    const token = signToken({
      sub: user.id,
      accountId: user.account!.id,
    });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        accountNumber: user.account?.accountNumber,
        balance: Number(user.account?.balance || 0),
      },
      token,
    };
  },
};
