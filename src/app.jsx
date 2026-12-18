import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/navbar";
import PrivateRoute from "./components/private-route";
import Login from "./pages/login";
import Register from "./pages/register";
import TrailsList from "./pages/trails-list";
import TrailDetail from "./pages/trail-detail";
import { logout } from "./services/auth-service";

export default function App() {
  const [token, setToken] = useState(null);
  function startSession(data) {
    // TODO 2.2: Guarda data.accessToken en el estado. Las rutas de abajo se encargan de navegar.
    setToken(data.accessToken)
  }

  function clearSession() {
    // TODO 5.3: Vacía el token. También reutilizaremos esta función en la iteración 6.
    setToken(null)
  }

  const session = { token, onUnauthorized: clearSession };
  async function handleLogout() {
    // TODO 5.3: Espera a logout(session) y después llama a clearSession().
    await logout(session)
    clearSession()
  }
  
  const catalog = <Navigate to="/trails" replace />;
  return (
    <>
      <Navbar token={token} onLogout={handleLogout} />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route
            path="/login"
            element={token ? catalog : <Login onSuccess={startSession} />}
          />
          <Route
            path="/register"
            element={token ? catalog : <Register onSuccess={startSession} />}
          />
          <Route element={<PrivateRoute token={token} />}>
            <Route path="/trails" element={<TrailsList session={session} />} />
            <Route
              path="/trails/:id"
              element={<TrailDetail session={session} />}
            />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
