import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const linkStyle = ({ isActive }) => ({
    padding: "8px 10px",
    borderRadius: 10,
    textDecoration: "none",
    opacity: isActive ? 1 : 0.8,
    border: isActive ? "1px solid rgba(255,255,255,0.18)" : "1px solid rgba(255,255,255,0.08)"
  });

  return (
    <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.10)" }}>
      <div style={{ maxWidth: 980, margin: "0 auto", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ fontWeight: 700 }}>StreamList</div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <NavLink to="/" style={linkStyle}>Home</NavLink>
          <NavLink to="/movies" style={linkStyle}>Movies</NavLink>
          <NavLink to="/cart" style={linkStyle}>Cart</NavLink>
          <NavLink to="/about" style={linkStyle}>About</NavLink>
        </div>

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ fontSize: 13, opacity: 0.85 }}>
            {user?.email || user?.name || ""}
          </div>
          <button type="button" onClick={onLogout}>
            Log out
          </button>
        </div>
      </div>
    </div>
  );
}
