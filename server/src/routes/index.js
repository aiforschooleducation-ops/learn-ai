import { Router } from 'express';
import authRoutes from './auth.routes.js';
import classRoutes from './classes.routes.js';
import lessonRoutes from './lessons.routes.js';
import progressRoutes from './progress.routes.js';
import quizRoutes from './quiz.routes.js';
import adminRoutes from './admin.routes.js';
import chatRoutes from './chat.routes.js';

const router = Router();

router.get('/health', (req, res) => res.json({ data: { status: 'ok' } }));

router.use('/auth', authRoutes);
router.use('/classes', classRoutes);
router.use('/lessons', lessonRoutes);
router.use('/progress', progressRoutes);
router.use('/quiz', quizRoutes);
router.use('/admin', adminRoutes);
router.use('/chat', chatRoutes);

export default router;
