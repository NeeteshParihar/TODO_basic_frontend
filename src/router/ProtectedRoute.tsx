import { Navigate } from "react-router";
import { useSelector } from "react-redux";
import type { RootState } from "../Features/store";

interface ProtectedRouteProps {
  children: React.ReactNode;
  /** Where to redirect when not authenticated. Defaults to "/". */
  redirectTo?: string;
}

/**
 * Wraps a route element and redirects unauthenticated users.
 * Replaces the inline ternary auth guards scattered across App.tsx.
 */
const ProtectedRoute = ({
  children,
  redirectTo = "/",
}: ProtectedRouteProps) => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  return isAuthenticated ? <>{children}</> : <Navigate to={redirectTo} replace />;
};

export default ProtectedRoute;
