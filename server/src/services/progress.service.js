import * as progressModel from '../models/pg/progress.model.js';
import { Lesson } from '../models/mongo/Lesson.model.js';

export async function startLesson(studentId, lessonId) {
  const lesson = await Lesson.findById(lessonId).lean();
  if (!lesson) throw Object.assign(new Error('Lesson not found'), { status: 404, code: 'NOT_FOUND' });

  // Don't reset a completed lesson — that would lock subsequent lessons
  const existing = await progressModel.getProgress(studentId, lessonId);
  if (existing?.status === 'completed') {
    return { progressId: existing.id, status: 'completed' };
  }

  const progress = await progressModel.upsertProgress(studentId, lessonId, {
    status: 'in_progress',
    screensCompleted: 0,
    startedAt: new Date(),
  });

  return { progressId: progress.id, status: progress.status };
}

export async function completeScreen(studentId, lessonId, screenId) {
  const lesson = await Lesson.findById(lessonId).lean();
  if (!lesson) throw Object.assign(new Error('Lesson not found'), { status: 404, code: 'NOT_FOUND' });

  const totalScreens = lesson.screens.length;

  // If already completed, just report done (don't double-count screens)
  const existing = await progressModel.getProgress(studentId, lessonId);
  if (existing?.status === 'completed') {
    return { screensCompleted: existing.screens_completed, totalScreens, lessonComplete: true };
  }

  const progress = await progressModel.incrementScreensCompleted(studentId, lessonId);

  if (!progress) {
    // Auto-start if not started
    await progressModel.upsertProgress(studentId, lessonId, {
      status: 'in_progress',
      screensCompleted: 1,
      startedAt: new Date(),
    });
    return { screensCompleted: 1, totalScreens, lessonComplete: totalScreens === 1 };
  }

  return {
    screensCompleted: progress.screens_completed,
    totalScreens,
    lessonComplete: progress.screens_completed >= totalScreens,
  };
}

export async function completeLesson(studentId, lessonId) {
  const lesson = await Lesson.findById(lessonId).lean();
  if (!lesson) throw Object.assign(new Error('Lesson not found'), { status: 404, code: 'NOT_FOUND' });

  const progress = await progressModel.upsertProgress(studentId, lessonId, {
    status: 'completed',
    screensCompleted: lesson.screens.length,
    completedAt: new Date(),
  });

  return { status: 'completed', lessonId };
}

export async function getMyProgress(studentId) {
  return progressModel.getAllProgress(studentId);
}
