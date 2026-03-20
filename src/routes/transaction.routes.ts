import { Router } from 'express';
import { transactionController } from '../controllers/transaction.controller';

const transactionRoutes = Router();

transactionRoutes.post('/deposit', transactionController.deposit);
transactionRoutes.post('/withdraw', transactionController.withdraw);
transactionRoutes.post('/transfer', transactionController.transfer);

export { transactionRoutes };
