import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import '../styles/navbar.css';

export default function NavBar() {
  const { isAuthenticated, logout, user } = useAuth();
  const { totalQty } = useCart();

  return (
    <nav className="navBar">
      <div className="navBrand">StreamList</div>
      <div className="navLinks">
        <NavLink to="/discover" className={({ isActive }) => (isActive ? 'navLink active' : 'navLink')}>Discover</NavLink>
        <NavLink to="/cart" className={({ isActive }) => (isActive ? 'navLink active' : 'navLink')}>
          Cart{totalQty ? ` (${totalQty})` : ''}
        </NavLink>
        <NavLink to="/cards" className={({ isActive }) => (isActive ? 'navLink active' : 'navLink')}>Cards</NavLink>
      </div>
      <div className="navRight">
        {isAuthenticated ? (
          <>
            <div className="navUser">{user?.name || 'User'}</div>
            <button type="button" className="navBtn" onClick={logout}>Log out</button>
          </>
        ) : (
          <NavLink to="/login" className="navLink">Login</NavLink>
        )}
      </div>
    </nav>
  );
}
