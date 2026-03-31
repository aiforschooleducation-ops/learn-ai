import { Router } from 'express';
import * as lessonsController from '../controllers/lessons.controller.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/:lessonId', verifyToken, requireRole('student'), lessonsController.getLesson);

export default router;
