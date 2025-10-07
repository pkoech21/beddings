import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav
      className="navbar navbar-expand-lg"
      style={{
        backgroundColor: '#f8c8dc', // light pink
        boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
      }}
    >
      <div className="container">
        <Link
          className="navbar-brand fw-bold text-dark"
          to="/"
          style={{ fontSize: '1.5rem', letterSpacing: '1px' }}
        >
          EX-US Duvets
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link text-dark fw-semibold" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-dark fw-semibold" to="/products">
                Products
              </Link>
            </li>

            {user ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link text-dark fw-semibold" to="/dashboard">
                    Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-dark fw-semibold" to="/cart">
                    Cart
                  </Link>
                </li>
                <li className="nav-item">
                  <button
                    className="btn btn-sm btn-outline-dark ms-2"
                    onClick={logout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link text-dark fw-semibold" to="/login">
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-dark fw-semibold" to="/signup">
                    Signup
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>

      {/* Optional inline hover styles */}
      <style>
        {`
          .nav-link:hover {
            color: #ff4081 !important;
            text-decoration: underline;
            transition: color 0.3s ease;
          }
          .btn-outline-dark:hover {
            background-color: #ff80ab !important;
            color: white !important;
            border-color: #ff80ab !important;
          }
        `}
      </style>
    </nav>
  );
}

