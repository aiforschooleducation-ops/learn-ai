import * as quizService from '../services/quiz.service.js';

export async function getQuizForLesson(req, res, next) {
  try {
    const quiz = await quizService.getQuizForLesson(req.user.id, req.params.lessonId);
    res.json({ data: quiz });
  } catch (err) {
    next(err);
  }
}

export async function submitQuiz(req, res, next) {
  try {
    const { answers } = req.body;
    if (!Array.isArray(answers)) {
      return res.status(400).json({ error: { code: 'MISSING_FIELDS', message: 'answers array required' } });
    }
    const result = await quizService.submitQuiz(req.user.id, req.params.quizId, answers);
    res.json({ data: result });
  } catch (err) {
    next(err);
  }
}
