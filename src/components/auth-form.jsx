import { useState } from "react";
import { Link } from "react-router-dom";
export default function AuthForm({ registering, submit, onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const title = registering ? "Crear cuenta" : "Iniciar sesión";
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const values = registering
        ? { name, email, password }
        : { email, password };
      const data = await submit(values);
      onSuccess(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="row g-0 panel mx-auto mt-md-5">
      <div className="col-md-6 landscape p-4 p-lg-5 d-flex align-items-end">
        <h2>Descubre tu próxima ruta.</h2>
      </div>
      <form
        className="col-md-6 p-4 p-lg-5 d-grid gap-3"
        onSubmit={handleSubmit}
      >
        <h1>{title}</h1>
        {!registering && (
          <small>Cuenta de prueba · demo@example.com / 123456</small>
        )}
        {registering && (
          <label>
            Nombre
            <input
              className="form-control"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
        )}
        <label>
          Email
          <input
            type="email"
            className="form-control"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            className="form-control"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {error && (
          <div role="alert" className="alert alert-danger">
            {error}
          </div>
        )}
        <button className="btn btn-success py-2" disabled={busy}>
          {title}
        </button>
        {registering ? (
          <Link to="/login">Ya tengo cuenta</Link>
        ) : (
          <Link to="/register">Quiero registrarme</Link>
        )}
      </form>
    </section>
  );
}
