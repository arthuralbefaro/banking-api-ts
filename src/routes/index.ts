import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware';
import { accountRoutes } from './account.routes';
import { authRoutes } from './auth.routes';
import { transactionRoutes } from './transaction.routes';
import { userRoutes } from './user.routes';

const routes = Router();

routes.get('/health', (_request, response) => {
  return response.json({ message: 'API online.' });
});

routes.use('/auth', authRoutes);
routes.use('/users', authMiddleware, userRoutes);
routes.use('/accounts', authMiddleware, accountRoutes);
routes.use('/transactions', authMiddleware, transactionRoutes);

export { routes };
