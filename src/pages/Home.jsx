import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      {/* Navbar Section */}
      <nav className="navbar navbar-light bg-white shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">EX-US Duvets</Link>

          {/* Hamburger Button */}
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

          {/* Collapsible Links */}
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/dashboard">Dashboard</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/profile">Profile</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Home Content */}
      <div className="text-center py-5 bg-light">
        <h1 className="display-4">Welcome to EX-US Duvets</h1>
        <p className="lead">Quality duvets and bedding shipped from the US</p>

        <div className="container mt-4">
          <div className="row justify-content-center">
            <div className="col-md-4 mb-3">
              <img src="/images/duvet 1.jpg" alt="Duvet 1" className="img-fluid rounded shadow" />
            </div>
            <div className="col-md-4 mb-3">
              <img src="/images/duvet2.jpg" alt="Duvet 2" className="img-fluid rounded shadow" />
            </div>
            <div className="col-md-4 mb-3">
              <img src="/images/duvet3.jpg" alt="Duvet 3" className="img-fluid rounded shadow" />
            </div>
          </div>
        </div>

        <Link to="/products" className="btn btn-primary btn-lg mt-4">
          Shop Now
        </Link>
      </div>
    </>
  );
}
