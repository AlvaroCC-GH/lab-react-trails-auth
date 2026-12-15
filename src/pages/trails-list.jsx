import { useState, useEffect } from "react";
import TrailCard from "../components/trail-card";
import { listTrails } from "../services/trails-service";
export default function TrailsList({ session }) {
  const [trails, setTrails] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    listTrails(session)
      .then(setTrails)
      .catch((err) => setError(err.response?.data?.message || err.message));
  }, [session]);
  if (error) return <p role="alert">{error}</p>;
  if (!trails) return <p>Cargando rutas…</p>;
  return (
    <>
      <h1 className="my-4">Explora las rutas</h1>
      <div className="row g-4">
        {trails.map((trail) => (
          <div key={trail.id} className="col-sm-6 col-lg-4">
            <TrailCard trail={trail} />
          </div>
        ))}
      </div>
    </>
  );
}
