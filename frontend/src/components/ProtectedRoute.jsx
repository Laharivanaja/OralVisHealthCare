import { Navigate } from 'react-router-dom';
export default function ProtectedRoute({ children, roleRequired }) {
  const token = localStorage.getItem('oralvis_token');
  if (!token) return <Navigate to="/login" replace />;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    if (roleRequired && payload.role !== roleRequired) return <Navigate to="/login" replace />;
    return children;
  } catch (e) {
    return <Navigate to="/login" replace />;
  }
}
