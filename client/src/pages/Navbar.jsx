
import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { admin, logout } = useAuth();

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        Her<span>Support</span>
      </Link>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/resources">Resources</NavLink>

        {admin ? (
          <>
            <NavLink to="/admin/dashboard">Dashboard</NavLink>
            <button className="link-button" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <NavLink to="/admin/login">Admin</NavLink>
        )}
      </nav>
    </header>
  );
}
