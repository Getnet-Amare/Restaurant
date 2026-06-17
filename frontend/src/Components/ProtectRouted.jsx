import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, role, allowAdmin = false }) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // if exact role match OR admin override allowed
  const hasAccess = userRole === role || (allowAdmin && userRole === "admin");

  if (!hasAccess) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;
