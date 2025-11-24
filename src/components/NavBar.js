import React from "react";
import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <header className="navbar">
      <div className="navbar-logo">🎬 StreamList</div>
      <nav className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link nav-link-active" : "nav-link")}>StreamList</NavLink>
        <NavLink to="/movies" className={({ isActive }) => (isActive ? "nav-link nav-link-active" : "nav-link")}>Movies</NavLink>
        <NavLink to="/cart" className={({ isActive }) => (isActive ? "nav-link nav-link-active" : "nav-link")}>Cart</NavLink>
        <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link nav-link-active" : "nav-link")}>About</NavLink>
      </nav>
    </header>
  );
}

export default NavBar;
