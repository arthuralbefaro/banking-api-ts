import { Router } from 'express';
import { accountController } from '../controllers/account.controller';

const accountRoutes = Router();

accountRoutes.get('/me', accountController.getMyAccount);
accountRoutes.get('/balance', accountController.getBalance);
accountRoutes.get('/extract', accountController.getExtract);

export { accountRoutes };
