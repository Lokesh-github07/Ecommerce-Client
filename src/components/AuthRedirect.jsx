
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AuthRedirect() {
  const { isLoggedIn, loading } = useAuth();

  if (loading) {
    return <div>Checking authentication...</div>;
  }

  return isLoggedIn ? <Navigate to="/" replace /> : <Outlet />;
}

export default AuthRedirect;
