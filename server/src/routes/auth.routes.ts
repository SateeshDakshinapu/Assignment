import { Router } from 'express';
import authController from '../controllers/auth.controller';
import authMiddleware from '../middleware/auth.middleware';
import validate from '../middleware/validate.middleware';
import { registerSchema, loginSchema } from '../utils/validators';

const router = Router();

// POST /api/auth/register - Register new user
router.post('/register', validate(registerSchema), authController.register);

// POST /api/auth/login - Login user
router.post('/login', validate(loginSchema), authController.login);

// GET /api/auth/me - Get current user profile
router.get('/me', authMiddleware, authController.getProfile);

export default router;
