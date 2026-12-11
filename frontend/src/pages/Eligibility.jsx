
import React, { useState } from 'react';

function Eligibility() {
  const [student, setStudent] = useState({
    state: '',
    category: '',
    income: '',
    education: '',
    gender: '',
  });

  const [checked, setChecked] = useState(false);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
    setChecked(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setChecked(true);
  };

  const eligibleSchemes = [
    {
      name: 'Central Sector Scheme of Scholarships',
      category: 'General',
      education: 'College / University',
      income: 450000,
    },
    {
      name: 'Post Matric Scholarship for SC Students',
      category: 'SC',
      education: 'Post Matric',
      income: 250000,
    },
    {
      name: 'Post Matric Scholarship for OBC Students',
      category: 'OBC',
      education: 'Post Matric',
      income: 150000,
    },
  ];

  const results = eligibleSchemes.filter((scheme) => {
    const categoryMatch =
      scheme.category === student.category;

    const incomeMatch =
      Number(student.income) <= scheme.income;

    const educationMatch =
      student.education === scheme.education ||
      (student.education === 'College / University' &&
        scheme.education === 'Post Matric');

    return categoryMatch && incomeMatch && educationMatch;
  });

  return (
    <div className="homepage">
      <div className="breadcrumb">
        Home / Student Services / Eligibility Assessment
      </div>

      <section className="directory-section">
        <div className="section-heading">
          <div>
            <h3>Scholarship Eligibility Assessment</h3>
            <span>
              Enter your details to explore potentially matching schemes.
            </span>
          </div>
        </div>

        <form className="scholarship-controls" onSubmit={handleSubmit}>
          <div className="scholarship-search">
            <label>State / Union Territory</label>
            <select
              name="state"
              value={student.state}
              onChange={handleChange}
              required
            >
              <option value="">Select State</option>
              {[
                'Karnataka', 'Bihar', 'Maharashtra', 'Delhi',
                'Uttar Pradesh', 'Tamil Nadu', 'Kerala',
                'West Bengal', 'Rajasthan', 'Other',
              ].map((state) => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>

          <div className="scholarship-filter">
            <label>Category</label>
            <select
              name="category"
              value={student.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="General">General</option>
              <option value="SC">SC</option>
              <option value="OBC">OBC</option>
            </select>
          </div>

          <div className="scholarship-search">
            <label>Annual Family Income (₹)</label>
            <input
              type="number"
              name="income"
              placeholder="Enter annual income"
              min="0"
              value={student.income}
              onChange={handleChange}
              required
            />
          </div>

          <div className="scholarship-filter">
            <label>Current Education Level</label>
            <select
              name="education"
              value={student.education}
              onChange={handleChange}
              required
            >
              <option value="">Select Education</option>
              <option value="School">School</option>
              <option value="Post Matric">Post Matric</option>
              <option value="College / University">
                College / University
              </option>
            </select>
          </div>

          <div className="scholarship-search">
            <label>Gender</label>
            <select
              name="gender"
              value={student.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select Gender</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <button type="submit" className="primary-btn">
            Check Eligibility
          </button>
        </form>

        {checked && (
          <div className="notice-board">
            <h3>Assessment Results</h3>

            {results.length > 0 ? (
              <>
                <p>
                  {results.length} potentially matching sample scheme(s) found.
                </p>
                {results.map((scheme) => (
                  <p key={scheme.name}>✓ {scheme.name}</p>
                ))}
              </>
            ) : (
              <p>
                No matching sample schemes found.
                Please explore the complete scholarship directory.
              </p>
            )}

            <p>
              This is a preliminary project demonstration,
              not an official eligibility determination.
              Verify all conditions with the scheme authority.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default Eligibility;
