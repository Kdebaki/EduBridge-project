
import React from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

function Signup() {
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

        <form onSubmit={(e) => {
          e.preventDefault();
          alert('Registration functionality will be connected soon.');
        }}>
          <label>Full Name</label>
          <input type="text" placeholder="Enter your full name" required />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Mobile Number</label>
          <input type="tel" placeholder="Enter your mobile number" required />

          <label>Create Password</label>
          <input type="password" placeholder="Create a password" required />

          <label>Confirm Password</label>
          <input type="password" placeholder="Confirm your password" required />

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
