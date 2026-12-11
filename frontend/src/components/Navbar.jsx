
import React from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="main-nav">
      <div className="container nav-links">

        <NavLink to="/">Home</NavLink>

        <NavLink to="/scholarships">
          Scholarships
        </NavLink>

        <NavLink to="/eligibility">
          Eligibility
        </NavLink>

        <NavLink to="/about">
          About Us
        </NavLink>

        <NavLink to="/contact">
          Contact Us
        </NavLink>

      </div>
    </nav>
  );
}

export default Navbar;
