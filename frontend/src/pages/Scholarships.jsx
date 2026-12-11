
import React, { useMemo, useState } from 'react';

const scholarships = [
  {
    id: 1,
    name: 'Central Sector Scheme of Scholarships',
    provider: 'Ministry of Education',
    category: 'Higher Education',
    eligibility: 'Meritorious Class XII students pursuing higher education.',
    level: 'College / University',
  },
  {
    id: 2,
    name: 'Post Matric Scholarship for SC Students',
    provider: 'Ministry of Social Justice & Empowerment',
    category: 'Post Matric',
    eligibility: 'SC students pursuing post-matriculation studies, subject to scheme conditions.',
    level: 'Post Matric',
  },
  {
    id: 3,
    name: 'National Means-cum-Merit Scholarship',
    provider: 'Ministry of Education',
    category: 'School Education',
    eligibility: 'Eligible meritorious students studying in Class VIII, subject to income criteria.',
    level: 'School',
  },
  {
    id: 4,
    name: 'Post Matric Scholarship for OBC Students',
    provider: 'Ministry of Social Justice & Empowerment',
    category: 'Post Matric',
    eligibility: 'Eligible OBC students pursuing post-matriculation education.',
    level: 'Post Matric',
  },
];

function Scholarships() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');

  const filteredScholarships = useMemo(() => {
    return scholarships.filter((scheme) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        scheme.name.toLowerCase().includes(search) ||
        scheme.provider.toLowerCase().includes(search);

      const matchesCategory =
        category === 'All' || scheme.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, category]);

  return (
    <div className="homepage">
      <div className="breadcrumb">
        Home / Scholarships / Scholarship Directory
      </div>

      <section className="directory-section">
        <div className="section-heading">
          <div>
            <h3>Scholarship Directory</h3>
            <span>
              Explore educational scholarship schemes across India.
            </span>
          </div>

          <span className="scheme-count">
            {filteredScholarships.length} Schemes
          </span>
        </div>

        <div className="scholarship-controls">
          <div className="scholarship-search">
            <label htmlFor="scholarship-search">
              Search Scholarship
            </label>

            <input
              id="scholarship-search"
              type="search"
              placeholder="Search by scheme or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="scholarship-filter">
            <label htmlFor="scholarship-category">
              Filter by Category
            </label>

            <select
              id="scholarship-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Higher Education">Higher Education</option>
              <option value="School Education">School Education</option>
              <option value="Post Matric">Post Matric</option>
            </select>
          </div>
        </div>

        <div className="scholarship-table-wrapper">
          <table className="scholarship-table">
            <thead>
              <tr>
                <th>Sl. No.</th>
                <th>Scholarship Scheme</th>
                <th>Providing Department</th>
                <th>Eligible Students</th>
                <th>Education Level</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredScholarships.length > 0 ? (
                filteredScholarships.map((scheme, index) => (
                  <tr key={scheme.id}>
                    <td>{index + 1}</td>
                    <td className="scheme-name">{scheme.name}</td>
                    <td>{scheme.provider}</td>
                    <td>{scheme.eligibility}</td>
                    <td>{scheme.level}</td>
                    <td>
                      <a
                        href="https://scholarships.gov.in/"
                        target="_blank"
                        rel="noreferrer"
                        className="scheme-link"
                      >
                        View Details ↗
                      </a>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="no-results">
                    No scholarships found. Try another search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="directory-footer">
          <p>
            Note: These are sample directory entries.
            Verify eligibility and scheme availability
            with the respective official authorities.
          </p>

          <a
            href="https://scholarships.gov.in/"
            target="_blank"
            rel="noreferrer"
            className="view-all-btn"
          >
            Visit National Scholarship Portal ↗
          </a>
        </div>
      </section>
    </div>
  );
}

export default Scholarships;
