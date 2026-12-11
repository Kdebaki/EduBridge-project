
import React from 'react';

function About() {
  return (
    <div className="homepage">
      <div className="breadcrumb">
        Home / About EduBridge
      </div>

      <section className="directory-section">
        <div className="section-heading">
          <div>
            <h3>About EduBridge</h3>
            <span>Student Scholarship & Entitlement Navigator</span>
          </div>
        </div>

        <div className="notice-board">
          <h3>Our Mission</h3>
          <p>
            EduBridge aims to simplify access to educational
            scholarships and student welfare opportunities
            through a unified information platform.
          </p>

          <h3>Our Vision</h3>
          <p>
            To help students discover relevant financial
            assistance and understand the opportunities
            available for their educational journey.
          </p>

          <h3>What EduBridge Offers</h3>
          <p>✓ Scholarship discovery and information.</p>
          <p>✓ Preliminary student eligibility assessment.</p>
          <p>✓ Educational entitlement information.</p>
          <p>✓ Application guidance and important updates.</p>

          <h3>Project Objective</h3>
          <p>
            The objective is to bring scholarship-related
            information together in an accessible and
            student-friendly digital platform.
          </p>
        </div>

        <div className="directory-footer">
          <p>
            EduBridge is an independent educational information
            project and is not an official government website.
          </p>
        </div>
      </section>
    </div>
  );
}

export default About;
