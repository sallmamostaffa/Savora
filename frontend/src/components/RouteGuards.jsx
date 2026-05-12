import { Navigate } from "react-router-dom";

export const PrivateRoute = ({ children }) =>
  localStorage.getItem("ef_token") ? children : <Navigate to="/login" />;

export const AdminRoute = ({ children, user }) =>
  user?.isAdmin ? children : <Navigate to="/" />;
