import { api } from './client.js';

export const progressApi = {
  startLesson: (lessonId) => api.post(`/progress/lesson/${lessonId}/start`, {}),
  completeScreen: (lessonId, screenId) => api.post(`/progress/lesson/${lessonId}/screen/${screenId}/complete`, {}),
  completeLesson: (lessonId) => api.post(`/progress/lesson/${lessonId}/complete`, {}),
  getMyProgress: () => api.get('/progress'),
};
