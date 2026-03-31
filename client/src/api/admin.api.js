import { apiRequest } from './client.js';
import { api } from './client.js';

export const adminApi = {
  getSchools: () => api.get('/admin/schools'),
  createSchool: (data) => api.post('/admin/schools', data),
  getClasses: (schoolId) => api.get(`/admin/classes?schoolId=${schoolId}`),
  createClass: (data) => api.post('/admin/classes', data),
  getStudents: (classId) => api.get(`/admin/students?classId=${classId}`),
  getClassProgress: (classId) => api.get(`/admin/progress?classId=${classId}`),
  getStudentProgress: (studentId) => api.get(`/admin/progress/student/${studentId}`),

  uploadStudents: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const token = localStorage.getItem('token');
    return apiRequest('/admin/students/upload', {
      method: 'POST',
      body: formData,
      headers: { Authorization: `Bearer ${token}` },
    });
  },
};
