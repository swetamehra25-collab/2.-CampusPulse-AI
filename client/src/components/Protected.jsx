import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Protected() {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <div className="center-loader"><span className="spinner"/>Preparing your workspace…</div>;
  return user ? <Outlet/> : <Navigate to="/login" replace state={{ from: location.pathname }} />;
}
