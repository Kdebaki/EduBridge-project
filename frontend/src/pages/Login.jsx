
import React from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

function Login() {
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
          <small>Secure Student Login Portal</small>
        </div>
      </div>

      <div className="auth-tricolor">
        <span></span><span></span><span></span>
      </div>

      <div className="auth-content">
        <div className="auth-info">
          <h2>Welcome to EduBridge</h2>
          <p>
            A unified platform to explore scholarships,
            educational benefits and student support schemes.
          </p>
          <ul>
            <li>Access scholarship information</li>
            <li>Explore student welfare schemes</li>
            <li>Check eligibility requirements</li>
            <li>Stay informed about opportunities</li>
          </ul>
        </div>

        <div className="auth-card">
          <h2>Student Login</h2>
          <p className="auth-subtitle">
            Enter your credentials to continue
          </p>

          <form onSubmit={(e) => {
            e.preventDefault();
            alert('Login functionality will be connected soon.');
          }}>
            <label>User ID / Email Address</label>
            <input
              type="text"
              placeholder="Enter your registered email"
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              required
            />

            <label>Enter CAPTCHA</label>
            <input
              type="text"
              placeholder="Enter verification code"
              required
            />

            <div className="captcha-box">EDU 482</div>

            <button type="submit" className="auth-button">
              LOGIN
            </button>
          </form>

          <div className="auth-links">
            <a href="#forgot">Forgot Password?</a>
            <p>
              New Student? <Link to="/signup">Register Here</Link>
            </p>
          </div>
        </div>
      </div>

      <p className="auth-note">
        For educational awareness and assistance only.
      </p>
    </div>
  );
}

export default Login;
