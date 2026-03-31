import { Router } from 'express';
import * as quizController from '../controllers/quiz.controller.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = Router();

router.get('/lesson/:lessonId', verifyToken, requireRole('student'), quizController.getQuizForLesson);
router.post('/:quizId/submit', verifyToken, requireRole('student'), quizController.submitQuiz);

export default router;
