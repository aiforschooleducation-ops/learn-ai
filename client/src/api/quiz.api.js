import { api } from './client.js';

export const quizApi = {
  getQuiz: (lessonId) => api.get(`/quiz/lesson/${lessonId}`),
  submit: (quizId, answers) => api.post(`/quiz/${quizId}/submit`, { answers }),
};
