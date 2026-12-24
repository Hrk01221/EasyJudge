import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import PageLoader from "./PageLoader";

const GuestRoute = () => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <PageLoader />;
  if (user) return <Navigate to={location.state?.from ?? "/profile"} replace />;
  return <Outlet />;
};

export default GuestRoute;