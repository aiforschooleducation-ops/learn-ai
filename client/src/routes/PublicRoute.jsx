import { Navigate } from 'react-router-dom';
import { useAuth } from '../store/AuthContext.jsx';

export default function PublicRoute({ children }) {
  const { user, isAuthenticated } = useAuth();
  if (isAuthenticated) {
    return <Navigate to={user?.role === 'admin' ? '/admin/dashboard' : '/classes'} replace />;
  }
  return children;
}
