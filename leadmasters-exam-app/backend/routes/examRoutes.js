import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { startExam, submitExam, getResult } from '../controllers/examController.js';

const router = express.Router();

router.get('/start', protect, startExam);
router.post('/submit', protect, submitExam);
router.get('/result/:id', protect, getResult);

export default router;
