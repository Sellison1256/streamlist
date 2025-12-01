import React from "react";
import { NavLink } from "react-router-dom";

function NavBar() {
  const linkClass = ({ isActive }) =>
    isActive ? "nav-link nav-link-active" : "nav-link";

  return (
    <header className="navbar">
      <div className="navbar-logo">🎬 StreamList</div>
      <nav className="navbar-links">
        <NavLink to="/" end className={linkClass}>
          StreamList
        </NavLink>
        <NavLink to="/movies" className={linkClass}>
          Movies
        </NavLink>
        <NavLink to="/cart" className={linkClass}>
          Cart
        </NavLink>
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>
      </nav>
    </header>
  );
}

export default NavBar;
