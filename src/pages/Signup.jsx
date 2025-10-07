import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { login } = useAuth(); // You can replace this with register() if you have one
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill out all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // Example: Simulate registration by logging in immediately
    login(email);
    navigate('/');
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light px-3">
      <div className="w-100" style={{ maxWidth: '420px' }}>
        <div className="card shadow-sm border-0 rounded-4">
          <div className="card-body p-4">
            <h3 className="text-center mb-4 fw-bold text-primary">Create Account</h3>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  className="form-control form-control-lg"
                  placeholder="Enter your full name"
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  required 
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  className="form-control form-control-lg"
                  placeholder="Enter your email"
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input 
                  type="password" 
                  className="form-control form-control-lg"
                  placeholder="Create a password"
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Confirm Password</label>
                <input 
                  type="password" 
                  className="form-control form-control-lg"
                  placeholder="Re-enter your password"
                  value={confirmPassword} 
                  onChange={(e) => setConfirmPassword(e.target.value)} 
                  required 
                />
              </div>

              <div className="d-grid gap-2 mt-4">
                <button type="submit" className="btn btn-primary btn-lg">
                  Register
                </button>
                <button 
                  type="button" 
                  className="btn btn-outline-secondary btn-lg"
                  onClick={handleBackToLogin}
                >
                  Back to Login
                </button>
              </div>
            </form>
          </div>
        </div>

        <p className="text-center mt-3 text-muted small">
          © {new Date().getFullYear()} EX-UK Duvets
        </p>
      </div>
    </div>
  );
}
