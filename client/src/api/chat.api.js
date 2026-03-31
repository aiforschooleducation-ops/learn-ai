import { api } from './client.js';

export const chatApi = {
  send: (lessonId, messages, studentName) =>
    api.post('/chat', { lessonId, messages, studentName }),
};
