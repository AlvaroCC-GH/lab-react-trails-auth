import { Navigate, Outlet } from "react-router-dom";
export default function PrivateRoute({ token }) {
  // TODO 3: Sin token, redirige a /login con Navigate y replace.
  if (!token) {
    return <navigate to="/login" replace />
  }

  return <Outlet />;
}
