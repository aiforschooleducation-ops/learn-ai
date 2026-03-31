import { api } from './client.js';

export const authApi = {
  studentLogin: (username, password) => api.post('/auth/student/login', { username, password }),
  adminLogin: (username, password) => api.post('/auth/admin/login', { username, password }),
  logout: () => api.post('/auth/logout', {}),
  me: () => api.get('/auth/me'),
};
