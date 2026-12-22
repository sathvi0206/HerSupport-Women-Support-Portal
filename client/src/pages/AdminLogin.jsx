import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const { admin, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  if (admin) return <Navigate to="/admin/dashboard" replace />;

  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try { await login(email, password); navigate("/admin/dashboard"); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return <main className="page narrow section">
    <span className="eyebrow">ADMIN ACCESS</span><h1>Sign in</h1>
    <form className="form-card" onSubmit={submit}>
      <label>Email<input type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
      <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required /></label>
      {error && <p className="error">{error}</p>}
      <button className="primary-button" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
    </form>
    <p className="muted small">Admin account is created from the server environment settings. Do not share its credentials.</p>
  </main>;
}
