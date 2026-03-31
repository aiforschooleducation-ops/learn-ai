import { Router } from 'express';
import * as classesController from '../controllers/classes.controller.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/', verifyToken, requireRole('student'), classesController.getMyClasses);
router.get('/:classId/lessons', verifyToken, requireRole('student'), classesController.getLessonsForClass);

export default router;
