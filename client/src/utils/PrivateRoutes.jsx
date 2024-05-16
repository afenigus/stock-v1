import { Outlet, Navigate } from "react-router-dom";

const PrivateRoutes = () => {
  const token = localStorage.getItem("token");
  const auth = localStorage.getItem("persist:root");
  const isAuthenticated = JSON.parse(auth);
  return token && isAuthenticated.isLoggedIn ? (
    <Outlet />
  ) : (
    <Navigate to="/login" />
  );
};

export default PrivateRoutes;
