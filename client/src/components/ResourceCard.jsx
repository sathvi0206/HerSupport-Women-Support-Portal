import { Link } from "react-router-dom";

export default function ResourceCard({ resource }) {
  return <article className="resource-card">
    <span className="tag">{resource.category}</span>
    <h3>{resource.title}</h3>
    <p>{resource.description.slice(0, 145)}{resource.description.length > 145 ? "…" : ""}</p>
    <Link className="text-link" to={`/resources/${resource._id}`}>View details →</Link>
  </article>;
}
