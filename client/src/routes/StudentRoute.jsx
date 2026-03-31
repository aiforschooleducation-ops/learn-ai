import { Navigate } from 'react-router-dom';
import { useAuth } from '../store/AuthContext.jsx';

export default function StudentRoute({ children }) {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (user?.role !== 'student') return <Navigate to="/admin/dashboard" replace />;
  return children;
}
