
import React, { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert('Thank you for contacting EduBridge! This is a demonstration form.');

    setForm({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="homepage">
      <div className="breadcrumb">
        Home / Contact Us
      </div>

      <section className="directory-section">
        <div className="section-heading">
          <div>
            <h3>Contact EduBridge</h3>
            <span>
              Share your queries, suggestions and feedback.
            </span>
          </div>
        </div>

        <div className="notice-board">
          <h3>We Are Here to Help</h3>
          <p>
            Have questions about scholarship information
            or student entitlements? Send us a message.
          </p>
        </div>

        <form
          className="scholarship-controls"
          onSubmit={handleSubmit}
        >
          <div className="scholarship-search">
            <label htmlFor="contact-name">Full Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="scholarship-filter">
            <label htmlFor="contact-email">Email Address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="scholarship-search">
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="Enter subject"
              value={form.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div className="scholarship-filter">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Write your message here..."
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="primary-btn">
            Submit Message
          </button>
        </form>

        <div className="directory-footer">
          <p>
            EduBridge is an independent educational information
            project. This demonstration form does not send
            messages to a backend server.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Contact;
