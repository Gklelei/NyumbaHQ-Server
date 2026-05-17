import { AuthController } from '@/features/auth/auth.controller.js';
import express from 'express';

const router = express.Router();
const authController = new AuthController();

router.post('/register', authController.Register);
router.post('/login', authController.Login);
router.get('/user', authController.getUser);
router.post('/logout', authController.Logout);
router.get('/verify-token', authController.verifyToken);

export default router;
