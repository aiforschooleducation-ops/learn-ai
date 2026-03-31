import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import * as authController from '../controllers/auth.controller.js';
import { verifyToken } from '../middleware/auth.js';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: { code: 'TOO_MANY_REQUESTS', message: 'Too many login attempts. Please wait a minute.' } },
});

router.post('/student/login', loginLimiter, authController.studentLogin);
router.post('/admin/login', loginLimiter, authController.adminLogin);
router.post('/logout', verifyToken, authController.logout);
router.get('/me', verifyToken, authController.me);

export default router;
