import { Navigate } from 'react-router-dom';
import { useAuth } from '../store/AuthContext.jsx';

export default function AdminRoute({ children }) {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;
  if (user?.role !== 'admin') return <Navigate to="/login" replace />;
  return children;
}
