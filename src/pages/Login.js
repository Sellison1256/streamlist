import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/login.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    login({ name: name.trim() || 'User', email: email.trim() || 'user@example.com', provider: 'oauth' });
    navigate('/discover', { replace: true });
  };

  return (
    <div className="loginPage">
      <div className="loginCard">
        <h1>StreamList</h1>
        <p className="loginSub">Sign in to access the app.</p>

        <form onSubmit={onSubmit} className="loginForm">
          <label>
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Sean" />
          </label>
          <label>
            Email
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="sean@example.com" />
          </label>
          <button type="submit" className="loginBtn">Sign in</button>
        </form>

        <p className="loginNote">
          This screen is wired for an OAuth-style login flow. If your course requires a real provider
          (Google/Auth0), keep the redirect behavior and swap the form submit for the provider callback.
        </p>
      </div>
    </div>
  );
}
