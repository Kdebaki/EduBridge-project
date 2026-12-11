
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    if (!/^\d{10}$/.test(formData.mobile)) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }

    try {
      const accounts = JSON.parse(
        localStorage.getItem('edubridgeAccounts') || '[]'
      );

      const email = formData.email.trim().toLowerCase();

      if (accounts.some(user => user.email === email)) {
        setError('This email is already registered.');
        return;
      }

      const passwordHash = await hashPassword(formData.password);

      accounts.push({
        full_name: formData.full_name.trim(),
        email,
        mobile: formData.mobile,
        passwordHash
      });

      localStorage.setItem(
        'edubridgeAccounts',
        JSON.stringify(accounts)
      );

      setSuccess('Registration successful! Redirecting to Login...');

      setTimeout(() => navigate('/login'), 1200);

    } catch (err) {
      setError('Registration failed. Please try again.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-top-strip">
        Government Information Portal | EduBridge
      </div>

      <div className="auth-heading">
        <div className="auth-logo">EB</div>
        <div>
          <h2>EduBridge</h2>
          <p>Student Scholarship & Entitlement Navigator</p>
          <small>New Student Registration</small>
        </div>
      </div>

      <div className="auth-tricolor">
        <span></span><span></span><span></span>
      </div>

      <div className="auth-card signup-card">
        <h2>Student Registration</h2>
        <p className="auth-subtitle">
          Create your EduBridge account
        </p>

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            name="full_name"
            placeholder="Enter your full name"
            value={formData.full_name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            name="mobile"
            placeholder="Enter your 10-digit mobile number"
            value={formData.mobile}
            onChange={handleChange}
            maxLength="10"
            required
          />

          <label>Create Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          {error && (
            <p style={{ color: 'red', marginTop: '12px' }}>
              {error}
            </p>
          )}

          {success && (
            <p style={{ color: 'green', marginTop: '12px' }}>
              {success}
            </p>
          )}

          <button type="submit" className="auth-button">
            REGISTER
          </button>
        </form>

        <div className="auth-links">
          Already registered? <Link to="/login">Login Here</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
