import React from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function NavBar() {
  const cart = useCart() || {};
  const items = Array.isArray(cart.items) ? cart.items : [];
  const count = items.reduce((total, item) => total + (Number(item?.quantity) || 0), 0);

  return (
    <nav className="nav">
      <div className="nav-brand">
        <span className="nav-logo">EZTechMovie</span>
        <span className="nav-title">StreamList</span>
      </div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            My List
          </NavLink>
        </li>
        <li>
          <NavLink to="/movies" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Discover
          </NavLink>
        </li>
        <li>
          <NavLink to="/cart" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Cart{count > 0 ? ` (${count})` : ""}
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;
