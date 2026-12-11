
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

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

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredScholarships = useMemo(() => {
    return scholarships.filter((scheme) => {
      const matchesSearch =
        scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scheme.provider.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' ||
        scheme.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="homepage">

      <div className="breadcrumb">
        Home / Student Support Portal
      </div>

      {/* HERO SECTION */}
      <section className="hero-banner">
        <div className="hero-content">
          <div className="hero-label">
            STUDENT SCHOLARSHIP & ENTITLEMENT NAVIGATOR
          </div>

          <h2>
            Find the Right Scholarship.
            <br />
            Build a Better Future.
          </h2>

          <p>
            Discover educational scholarships, check eligibility
            and explore financial assistance opportunities
            available for students across India.
          </p>

          <div className="hero-buttons">
            <Link to="/scholarships" className="primary-btn">
              Explore Scholarships
            </Link>

            <Link to="/eligibility" className="secondary-btn">
              Check Eligibility
            </Link>
          </div>
        </div>

        <div className="hero-side">
          <div className="hero-side-heading">
            STUDENT SERVICES
          </div>

          <Link to="/scholarships">Search Scholarships →</Link>
          <Link to="/eligibility">Check Eligibility →</Link>
          <Link to="/scholarships">Explore Entitlements →</Link>
          <Link to="/scholarships">Application Guidance →</Link>
        </div>
      </section>

      {/* IMPORTANT INFORMATION */}
      <section className="information-section">
        <div className="section-heading">
          <h3>Important Information</h3>
          <span>Student Support Services</span>
        </div>

        <div className="information-grid">
          <div className="info-panel">
            <div className="info-number">01</div>
            <div>
              <h4>Scholarship Discovery</h4>
              <p>Explore available scholarship schemes based on your educational requirements.</p>
              <Link to="/scholarships">View Details →</Link>
            </div>
          </div>

          <div className="info-panel">
            <div className="info-number">02</div>
            <div>
              <h4>Eligibility Assessment</h4>
              <p>Understand eligibility requirements using your student profile.</p>
              <Link to="/eligibility">Check Now →</Link>
            </div>
          </div>

          <div className="info-panel">
            <div className="info-number">03</div>
            <div>
              <h4>Student Entitlements</h4>
              <p>Learn about educational benefits and financial assistance.</p>
              <Link to="/scholarships">Know More →</Link>
            </div>
          </div>

          <div className="info-panel">
            <div className="info-number">04</div>
            <div>
              <h4>Application Guidance</h4>
              <p>Find information about documents, procedures and deadlines.</p>
              <Link to="/scholarships">Read Guidelines →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED SCHOLARSHIPS */}
      <section className="featured-section">
        <div className="section-heading">
          <div>
            <h3>Featured Scholarships</h3>
            <span>Selected Government Scholarship Schemes</span>
          </div>

          <Link to="/scholarships" className="featured-view-all">
            View All Scholarships →
          </Link>
        </div>

        <div className="featured-grid">
          {scholarships.slice(0, 3).map((scheme) => (
            <div className="featured-card" key={scheme.id}>

              <div className="featured-card-top">
                <span className="featured-tag">
                  GOVERNMENT SCHEME
                </span>
                <span className="featured-number">
                  0{scheme.id}
                </span>
              </div>

              <h4>{scheme.name}</h4>

              <p className="featured-provider">
                {scheme.provider}
              </p>

              <p className="featured-description">
                {scheme.eligibility}
              </p>

              <div className="featured-card-footer">
                <span>{scheme.level}</span>

                <Link to="/scholarships">
                  View Details →
                </Link>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* NOTICES */}
      <section className="notices-section">
        <div className="section-heading">
          <h3>Important Notices & Announcements</h3>
        </div>

        <div className="notice-board">
          <p>• Scholarship information and eligibility guidance are available through EduBridge.</p>
          <p>• Verify scheme details with the respective official departments.</p>
          <p>• Keep academic and income-related documents ready before applying.</p>
        </div>
      </section>

      {/* SCHOLARSHIP DIRECTORY */}
      <section className="directory-section">
        <div className="section-heading">
          <div>
            <h3>Scholarship Information</h3>
            <span>Explore selected government scholarship schemes</span>
          </div>

          <span className="scheme-count">
            {filteredScholarships.length} Schemes
          </span>
        </div>

        <div className="scholarship-controls">
          <div className="scholarship-search">
            <label htmlFor="scheme-search">Search Scholarship</label>

            <input
              id="scheme-search"
              type="search"
              placeholder="Enter scholarship name or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="scholarship-filter">
            <label htmlFor="scheme-category">Filter by Category</label>

            <select
              id="scheme-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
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
                      <Link
                        to="/scholarships"
                        className="scheme-link"
                      >
                        View Details →
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="no-results">
                    No scholarship schemes found. Try another search or category.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="directory-footer">
          <p>
            Note: These are sample directory entries. Verify eligibility
            and application availability with official authorities.
          </p>

          <a
            href="https://scholarships.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="view-all-btn"
          >
            Visit National Scholarship Portal ↗
          </a>
        </div>
      </section>

    </div>
  );
}

export default Home;
