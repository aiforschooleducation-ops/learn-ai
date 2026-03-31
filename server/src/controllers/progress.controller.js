import * as progressService from '../services/progress.service.js';

export async function startLesson(req, res, next) {
  try {
    const result = await progressService.startLesson(req.user.id, req.params.lessonId);
    res.json({ data: result });
  } catch (err) {
    next(err);
  }
}

export async function completeScreen(req, res, next) {
  try {
    const { lessonId, screenId } = req.params;
    const result = await progressService.completeScreen(req.user.id, lessonId, screenId);
    res.json({ data: result });
  } catch (err) {
    next(err);
  }
}

export async function completeLesson(req, res, next) {
  try {
    const result = await progressService.completeLesson(req.user.id, req.params.lessonId);
    res.json({ data: result });
  } catch (err) {
    next(err);
  }
}

export async function getMyProgress(req, res, next) {
  try {
    const progress = await progressService.getMyProgress(req.user.id);
    res.json({ data: progress });
  } catch (err) {
    next(err);
  }
}
