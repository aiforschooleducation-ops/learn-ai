import * as lessonsService from '../services/lessons.service.js';

export async function getLesson(req, res, next) {
  try {
    const lesson = await lessonsService.getLesson(req.user.id, req.params.lessonId);
    res.json({ data: lesson });
  } catch (err) {
    next(err);
  }
}
