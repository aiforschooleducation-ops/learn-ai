import { api } from './client.js';

export const lessonsApi = {
  getClasses: () => api.get('/classes'),
  getLessons: (classId) => api.get(`/classes/${classId}/lessons`),
  getLesson: (lessonId) => api.get(`/lessons/${lessonId}`),
};
