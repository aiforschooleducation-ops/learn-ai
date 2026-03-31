import { Router } from 'express';
import multer from 'multer';
import * as adminController from '../controllers/admin.controller.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

const adminAuth = [verifyToken, requireRole('admin')];

router.get('/schools', ...adminAuth, adminController.getSchools);
router.post('/schools', ...adminAuth, adminController.createSchool);

router.get('/classes', ...adminAuth, adminController.getClasses);
router.post('/classes', ...adminAuth, adminController.createClass);

router.post('/students/upload', ...adminAuth, upload.single('file'), adminController.uploadStudents);
router.get('/students', ...adminAuth, adminController.getStudents);

router.get('/progress', ...adminAuth, adminController.getClassProgress);
router.get('/progress/student/:studentId', ...adminAuth, adminController.getStudentProgress);

router.post('/lessons', ...adminAuth, adminController.createLesson);
router.post('/lessons/:lessonId/screens', ...adminAuth, adminController.addScreen);
router.post('/lessons/:lessonId/quiz', ...adminAuth, adminController.createQuiz);
router.post('/quiz/:quizId/questions', ...adminAuth, adminController.addQuestion);

export default router;
