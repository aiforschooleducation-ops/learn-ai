import { Router } from 'express';
import * as progressController from '../controllers/progress.controller.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = Router();

router.post('/lesson/:lessonId/start', verifyToken, requireRole('student'), progressController.startLesson);
router.post('/lesson/:lessonId/screen/:screenId/complete', verifyToken, requireRole('student'), progressController.completeScreen);
router.post('/lesson/:lessonId/complete', verifyToken, requireRole('student'), progressController.completeLesson);
router.get('/', verifyToken, requireRole('student'), progressController.getMyProgress);

export default router;
