import { Navigate, Outlet } from "@tanstack/react-router";
import { useAuth } from "../hooks/useAuth";
import { Role } from "../types";

interface ProtectedRouteProps {
  adminOnly?: boolean;
}

export function ProtectedRoute({ adminOnly = false }: ProtectedRouteProps) {
  const { user, isAdmin } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (adminOnly && !isAdmin) {
    // Redirect employees away from admin-only routes
    return <Navigate to="/sales" />;
  }

  return <Outlet />;
}

export function AdminOnly() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  const isAdmin = user.role === Role.admin;
  if (!isAdmin) return <Navigate to="/sales" />;
  return <Outlet />;
}
