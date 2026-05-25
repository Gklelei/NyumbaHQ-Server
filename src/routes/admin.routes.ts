import { SuperAdminController } from '@/features/Admin/admin.controller.js';
import { RequireJwt, RequireSuperAdmin } from '@/middleware/auth.middleware.js';
import express from 'express';
import { container } from 'tsyringe';

const router = express.Router();

const adminController = container.resolve(SuperAdminController);

router.post('/landlord/register', RequireJwt, RequireSuperAdmin, adminController.REGISTER);
router.patch('/landlord/update', RequireJwt, RequireSuperAdmin, adminController.UPDATE);

export default router;
