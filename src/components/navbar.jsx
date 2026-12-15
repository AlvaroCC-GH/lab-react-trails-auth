import { Link } from "react-router-dom";
import { api } from "../services/api";
export default function Navbar({ token, onLogout }) {
  async function expire() {
    await api.post("/demo/expire");
    alert("Sesión caducada. Abre otra ruta o vuelve al listado sin recargar.");
  }
  async function handleClick() {
    try {
      await onLogout();
    } catch (error) {
      if (error.response?.status !== 401)
        alert(error.response?.data?.message || error.message);
    }
  }
  return (
    <header className="bg-white border-bottom">
      <nav className="container d-flex align-items-center flex-wrap gap-3 py-3">
        <Link className="brand me-auto" to="/trails">
          △ Trail Explorer
        </Link>
        {token ? (
          <>
            {import.meta.env.DEV && (
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={expire}
              >
                Simular sesión caducada
              </button>
            )}
            <button className="btn btn-success" onClick={handleClick}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Entrar</Link>
            <Link to="/register">Crear cuenta</Link>
          </>
        )}
      </nav>
    </header>
  );
}
