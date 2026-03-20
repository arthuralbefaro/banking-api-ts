import { Router } from 'express';
import { userController } from '../controllers/user.controller';

const userRoutes = Router();

userRoutes.get('/me', userController.getMe);
userRoutes.put('/me', userController.updateMe);
userRoutes.delete('/me', userController.deleteMe);

export { userRoutes };
