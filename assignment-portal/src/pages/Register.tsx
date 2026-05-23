import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import './Auth.css';

export const Register: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('User');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', { name, email, password, role });
      login(res.data);
      if (res.data.role === 'Admin') {
        navigate('/admin-dashboard');
      } else {
        navigate('/user-dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-layout animate-fade-in">
      <div className="auth-sidebar">
        <div className="sidebar-content animate-fade-in-up delay-200">
          <h1>Avidus Portal</h1>
          <p>Join our secure platform to start managing projects, tracking activity, and collaborating with your team.</p>
        </div>
      </div>
      
      <div className="auth-container">
        <div className="auth-card">
          <h2>Create an account</h2>
          <p className="auth-subtitle">Join us to start managing tasks efficiently</p>
          
          {error && <div className="auth-error">{error}</div>}
          
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="role">Account Role</label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="status-select"
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  color: '#fff',
                  outline: 'none',
                  fontSize: '0.95rem',
                  fontFamily: 'inherit',
                  cursor: 'pointer'
                }}
              >
                <option value="User" style={{ background: '#0a0d14', color: '#fff' }}>User (Create and Manage Own Tasks)</option>
                <option value="Admin" style={{ background: '#0a0d14', color: '#fff' }}>Admin (Full Portal Oversight)</option>
              </select>
            </div>
            <button type="submit" className="auth-submit primary-cta">
              Sign Up
            </button>
          </form>
          
          <p className="auth-footer">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};
