import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../state/auth/AuthContext";

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p style={{ padding: 16 }}>Carregando...</p>;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}
