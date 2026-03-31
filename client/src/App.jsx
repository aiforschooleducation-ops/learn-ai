import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './store/AuthContext.jsx';
import PublicRoute from './routes/PublicRoute.jsx';
import StudentRoute from './routes/StudentRoute.jsx';
import AdminRoute from './routes/AdminRoute.jsx';

import LandingPage from './screens/LandingPage.jsx';
import LoginScreen from './screens/LoginScreen.jsx';
import ClassSelectorScreen from './screens/ClassSelectorScreen.jsx';
import LessonListScreen from './screens/LessonListScreen.jsx';
import LessonPlayerScreen from './screens/LessonPlayerScreen.jsx';
import QuizScreen from './screens/QuizScreen.jsx';
import ResultsScreen from './screens/ResultsScreen.jsx';

import AdminLoginScreen from './screens/admin/AdminLoginScreen.jsx';
import AdminDashboardScreen from './screens/admin/AdminDashboardScreen.jsx';
import AdminStudentsScreen from './screens/admin/AdminStudentsScreen.jsx';
import AdminUploadScreen from './screens/admin/AdminUploadScreen.jsx';
import AdminProgressScreen from './screens/admin/AdminProgressScreen.jsx';
import AdminStudentDetailScreen from './screens/admin/AdminStudentDetailScreen.jsx';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          {/* Student routes */}
          <Route path="/login" element={<PublicRoute><LoginScreen /></PublicRoute>} />
          <Route path="/classes" element={<StudentRoute><ClassSelectorScreen /></StudentRoute>} />
          <Route path="/class/:classId/lessons" element={<StudentRoute><LessonListScreen /></StudentRoute>} />
          <Route path="/lesson/:lessonId/play" element={<StudentRoute><LessonPlayerScreen /></StudentRoute>} />
          <Route path="/lesson/:lessonId/quiz" element={<StudentRoute><QuizScreen /></StudentRoute>} />
          <Route path="/lesson/:lessonId/results" element={<StudentRoute><ResultsScreen /></StudentRoute>} />

          {/* Admin routes */}
          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
          <Route path="/admin/login" element={<PublicRoute><AdminLoginScreen /></PublicRoute>} />
          <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboardScreen /></AdminRoute>} />
          <Route path="/admin/students" element={<AdminRoute><AdminStudentsScreen /></AdminRoute>} />
          <Route path="/admin/upload" element={<AdminRoute><AdminUploadScreen /></AdminRoute>} />
          <Route path="/admin/progress" element={<AdminRoute><AdminProgressScreen /></AdminRoute>} />
          <Route path="/admin/progress/:studentId" element={<AdminRoute><AdminStudentDetailScreen /></AdminRoute>} />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
