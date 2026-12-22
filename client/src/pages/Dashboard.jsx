import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api";

export default function Dashboard() {
  const [resources, setResources] = useState([]);
  const [error, setError] = useState("");
  async function load() {
    try { const d = await apiRequest("/resources"); setResources(d.resources || []); }
    catch (e) { setError(e.message); }
  }
  useEffect(() => { load(); }, []);
  async function remove(id) {
    if (!window.confirm("Delete this resource?")) return;
    try { await apiRequest(`/resources/${id}`, { method: "DELETE" }); await load(); }
    catch (e) { setError(e.message); }
  }
  return <main className="page section">
    <div className="section-heading"><div><span className="eyebrow">ADMINISTRATION</span><h1>Resource dashboard</h1></div><Link className="primary-button" to="/admin/resources/new">+ Add resource</Link></div>
    {error && <p className="error">{error}</p>}
    <div className="table-wrap"><table><thead><tr><th>Title</th><th>Category</th><th>Actions</th></tr></thead>
      <tbody>{resources.map(r => <tr key={r._id}><td>{r.title}</td><td>{r.category}</td><td className="actions"><Link to={`/admin/resources/${r._id}/edit`}>Edit</Link><button className="danger-button" onClick={() => remove(r._id)}>Delete</button></td></tr>)}
      {!resources.length && <tr><td colSpan="3">No resources have been added yet.</td></tr>}</tbody>
    </table></div>
  </main>;
}
