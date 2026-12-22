import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiRequest } from "../api";

export default function ResourceDetails() {
  const { id } = useParams();
  const [resource, setResource] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { apiRequest(`/resources/${id}`).then(d => setResource(d.resource)).catch(e => setError(e.message)); }, [id]);
  if (error) return <main className="page section"><p className="error">{error}</p><Link to="/resources">Back to resources</Link></main>;
  if (!resource) return <main className="page section">Loading…</main>;
  return <main className="page section details">
    <Link className="text-link" to="/resources">← All resources</Link>
    <span className="tag">{resource.category}</span><h1>{resource.title}</h1>
    <p className="description">{resource.description}</p>
    {resource.contactNumber && <p><strong>Contact:</strong> {resource.contactNumber}</p>}
    {resource.websiteLink && <p><strong>Website:</strong> <a href={resource.websiteLink} target="_blank" rel="noreferrer">{resource.websiteLink}</a></p>}
    <p className="muted">Added: {new Date(resource.dateAdded).toLocaleDateString()}</p>
    <p className="notice">Please verify this information directly with the listed organisation or official government website before relying on it.</p>
  </main>;
}
