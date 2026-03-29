import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loadUser, clearAll } from '../utils/storage.js';

export default function Navbar() {
  const user = loadUser();
  const navigate = useNavigate();

  function handleLogout() {
    clearAll();
    navigate('/');
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="navbar-logo">🧭</span>
        <span className="navbar-title">Career Compass</span>
      </Link>
      <div className="navbar-actions">
        {user ? (
          <>
            <span className="navbar-username">Hi, {user.full_name.split(' ')[0]}</span>
            <Link to="/assessment" className="btn btn-outline btn-sm">
              Assessment
            </Link>
            <button onClick={handleLogout} className="btn btn-ghost btn-sm">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline btn-sm">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
