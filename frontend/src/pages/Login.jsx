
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

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (captcha.trim().toUpperCase() !== 'EDU482') {
      setError('Incorrect CAPTCHA. Please enter EDU 482.');
      return;
    }

    try {
      const accounts = JSON.parse(
        localStorage.getItem('edubridgeAccounts') || '[]'
      );

      const user = accounts.find(
        account => account.email === email.trim().toLowerCase()
      );

      if (!user) {
        setError('Account not found. Please register first.');
        return;
      }

      const passwordHash = await hashPassword(password);

      if (passwordHash !== user.passwordHash) {
        setError('Incorrect password. Please try again.');
        return;
      }

      localStorage.setItem(
        'edubridgeCurrentUser',
        JSON.stringify({
          full_name: user.full_name,
          email: user.email,
          mobile: user.mobile
        })
      );

      navigate('/');

    } catch (err) {
      setError('Unable to login. Please try again.');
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

          <form onSubmit={handleSubmit}>
            <label>User ID / Email Address</label>
            <input
              type="email"
              placeholder="Enter your registered email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <label>Enter CAPTCHA</label>
            <input
              type="text"
              placeholder="Enter verification code"
              value={captcha}
              onChange={(e) => setCaptcha(e.target.value)}
              required
            />

            <div className="captcha-box">EDU 482</div>

            {error && (
              <p style={{ color: 'red', marginTop: '12px' }}>
                {error}
              </p>
            )}

            <button type="submit" className="auth-button">
              LOGIN
            </button>
          </form>

          <div className="auth-links">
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
