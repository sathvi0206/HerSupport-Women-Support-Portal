import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { apiRequest } from "../api";
import ResourceCard from "../components/ResourceCard";

const categories = ["All categories", "Women's Rights", "Government Schemes", "Helplines", "Support Organizations"];

export default function Resources() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  const [category, setCategory] = useState(params.get("category") || "");
  const [resources, setResources] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const query = new URLSearchParams();
    if (search.trim()) query.set("search", search.trim());
    if (category) query.set("category", category);
    setParams(query, { replace: true });
    setLoading(true);
    fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/resources?${query}`, { signal: controller.signal })
      .then(async r => { const d = await r.json(); if (!r.ok) throw new Error(d.message || "Could not load resources."); return d; })
      .then(d => { setResources(d.resources || []); setError(""); })
      .catch(e => { if (e.name !== "AbortError") setError(e.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [search, category, setParams]);

  return <main className="page section">
    <span className="eyebrow">RESOURCE DIRECTORY</span><h1>Browse support resources</h1>
    <p className="muted">Search by title or narrow the list by category.</p>
    <div className="filters">
      <input aria-label="Search resources" placeholder="Search resources…" value={search} onChange={e => setSearch(e.target.value)} />
      <select aria-label="Filter by category" value={category} onChange={e => setCategory(e.target.value === "All categories" ? "" : e.target.value)}>
        {categories.map(c => <option key={c} value={c === "All categories" ? "" : c}>{c}</option>)}
      </select>
    </div>
    {loading && <p>Loading resources…</p>}
    {error && <p className="error">{error}. Check that the backend and database are running.</p>}
    {!loading && !error && resources.length === 0 && <p>No resources found. An administrator can add resources from the dashboard.</p>}
    <div className="resource-grid">{resources.map(r => <ResourceCard key={r._id} resource={r} />)}</div>
  </main>;
}
