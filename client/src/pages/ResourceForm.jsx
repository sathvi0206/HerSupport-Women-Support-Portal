import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../api";

const initial = { title: "", category: "Women's Rights", description: "", contactNumber: "", websiteLink: "" };
const categories = ["Women's Rights", "Government Schemes", "Helplines", "Support Organizations"];

export default function ResourceForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (id) apiRequest(`/resources/${id}`).then(d => setForm({ ...initial, ...d.resource })).catch(e => setError(e.message)); }, [id]);
  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function submit(e) {
    e.preventDefault(); setError("");
    if (form.description.trim().length < 20) return setError("Description must contain at least 20 characters.");
    if (form.websiteLink && !/^https?:\/\/.+\..+/.test(form.websiteLink)) return setError("Enter a valid website URL starting with http:// or https://.");
    setBusy(true);
    try {
      await apiRequest(id ? `/resources/${id}` : "/resources", { method: id ? "PUT" : "POST", body: JSON.stringify(form) });
      navigate("/admin/dashboard");
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }
  return <main className="page narrow section">
    <Link className="text-link" to="/admin/dashboard">← Dashboard</Link><h1>{id ? "Edit resource" : "Add a resource"}</h1>
    <form className="form-card" onSubmit={submit}>
      <label>Title<input name="title" value={form.title} onChange={change} minLength="3" required /></label>
      <label>Category<select name="category" value={form.category} onChange={change}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
      <label>Description<textarea name="description" value={form.description} onChange={change} minLength="20" rows="6" required /></label>
      <label>Contact number (optional)<input name="contactNumber" value={form.contactNumber || ""} onChange={change} /></label>
      <label>Website URL (optional)<input name="websiteLink" type="url" value={form.websiteLink || ""} onChange={change} placeholder="https://example.org" /></label>
      {error && <p className="error">{error}</p>}
      <button className="primary-button" disabled={busy}>{busy ? "Saving…" : "Save resource"}</button>
    </form>
  </main>;
}
