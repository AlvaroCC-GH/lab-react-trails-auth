import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getTrail } from "../services/trails-service";
export default function TrailDetail({ session }) {
  const { id } = useParams();
  const [trail, setTrail] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    getTrail(id, session)
      .then(setTrail)
      .catch((err) => setError(err.response?.data?.message || err.message));
  }, [id, session]);
  return (
    <>
      <Link to="/trails">← Todas las rutas</Link>
      {error ? (
        <p role="alert">{error}</p>
      ) : trail ? (
        <article className="panel mx-auto my-4">
          <img src={trail.image} alt="" />
          <div className="p-4">
            <small>
              {trail.location} · Dificultad {trail.difficulty}
            </small>
            <h1>{trail.name}</h1>
            <p>{trail.description}</p>
            <strong>
              {trail.distance} km · {trail.duration} h · {trail.elevation} m de
              desnivel
            </strong>
          </div>
        </article>
      ) : (
        <p>Cargando ficha…</p>
      )}
    </>
  );
}
