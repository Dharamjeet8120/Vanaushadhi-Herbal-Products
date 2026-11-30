import { Navigate } from "react-router-dom";
import { ROUTES } from "../../config/constants";
import { isAuthenticated } from "../../services/authStorage";

// Login ke bina is route ke andar ke pages nahi khulenge.
export default function ProtectedRoute({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to={ROUTES.login} replace />;
  }

  return children;
}
