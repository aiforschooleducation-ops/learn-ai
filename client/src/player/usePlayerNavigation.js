import { progressApi } from '../api/progress.api.js';

export function usePlayerNavigation(lessonId) {
  async function startLesson() {
    try {
      await progressApi.startLesson(lessonId);
    } catch {}
  }

  async function markScreenComplete(screenId) {
    try {
      return await progressApi.completeScreen(lessonId, screenId);
    } catch {}
  }

  async function markLessonComplete() {
    return progressApi.completeLesson(lessonId);
  }

  return { startLesson, markScreenComplete, markLessonComplete };
}
