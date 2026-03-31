import { Router } from 'express';
import { verifyToken } from '../middleware/auth.js';
import { chat } from '../controllers/chat.controller.js';

const router = Router();

router.post('/', verifyToken, chat);

export default router;
