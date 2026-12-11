
import React from "react";
import { useParams, useNavigate } from "react-router-dom";

function ScholarshipDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="container">
      <button onClick={() => navigate(-1)}>
        ← Back to Scholarships
      </button>

      <h1>Scholarship Details</h1>

      <p>
        Explore eligibility, benefits and application
        information for this scholarship.
      </p>

      <p><strong>Scholarship ID:</strong> {id}</p>
    </div>
  );
}

export default ScholarshipDetails;
