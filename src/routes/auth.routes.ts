import { AuthController } from '@/features/auth/auth.controller.js';
import { RequireJwt } from '@/middleware/auth.middleware.js';
import express from 'express';
import { container } from 'tsyringe';

const router = express.Router();

const authController = container.resolve(AuthController);

router.post('/register', authController.Register);

router.post('/login', authController.Login);
router.get('/user', RequireJwt, authController.getUser);
router.post('/logout', RequireJwt, authController.Logout);
router.get('/verify-token', RequireJwt, authController.verifyToken);

export default router;
