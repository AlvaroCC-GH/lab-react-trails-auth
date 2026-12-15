import { Link } from "react-router-dom";
export default function TrailCard({ trail }) {
  return (
    <Link className="panel d-block h-100" to={"/trails/" + trail.id}>
      <img src={trail.image} alt="" loading="lazy" />
      <div className="p-4">
        <small>
          {trail.location} · {trail.difficulty}
        </small>
        <h2 className="h4 mt-2">{trail.name}</h2>
        {trail.distance} km · {trail.duration} h · +{trail.elevation} m
      </div>
    </Link>
  );
}
