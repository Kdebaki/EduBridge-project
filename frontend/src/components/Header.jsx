
import React from 'react';

function Header() {
  return (
    <header className="gov-header">
      <div className="container header-content">

        <div className="site-brand">
          <div className="brand-symbol">EB</div>

          <div>
            <h1>EduBridge</h1>
            <p>Student Scholarship & Entitlement Navigator</p>
          </div>
        </div>

        <div className="header-right">
          <p>Government Information Portal – Student Support</p>

          <div className="access-links">
            <a href="#main">Skip to Main Content</a>
            <span>|</span>
            <a href="/contact">Contact Us</a>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Header;
