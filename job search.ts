import React from "react";

function JobSearch() {
  const jobs = [
    { id: 1, title: "Frontend Developer", company: "Tech Solutions", location: "Bangalore", type: "Full-time" },
    { id: 2, title: "Backend Developer", company: "CodeWorks", location: "Hyderabad", type: "Part-time" },
    { id: 3, title: "Mobile App Developer", company: "Appify", location: "Remote", type: "Internship" },
    { id: 4, title: "Cloud Engineer", company: "CloudNet", location: "Chennai", type: "Full-time" },
  ];

  return (
    <>
      <style>{`
        .jobsearch-container {
          font-family: Arial, sans-serif;
          padding: 20px;
          background: #f9f9f9;
          min-height: 100vh;
        }

        .jobsearch-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .jobsearch-image {
          max-width: 100%;
          height: auto;
          border-radius: 10px;
        }

        .jobsearch-title {
          margin-top: 15px;
          font-size: 2.5rem;
          color: #333;
        }

        .job-listings {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }

        .job-card {
          background: white;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 4px 8px rgba(0,0,0,0.1);
          transition: transform 0.2s;
        }

        .job-card:hover {
          transform: scale(1.03);
        }

        .apply-btn {
          margin-top: 10px;
          padding: 10px 15px;
          border: none;
          border-radius: 5px;
          background-color: #007bff;
          color: white;
          cursor: pointer;
          transition: background 0.3s;
        }

        .apply-btn:hover {
          background-color: #0056b3;
        }
      `}</style>

      <div className="jobsearch-container">
        {/* Header Image */}
        <div className="jobsearch-header">
          <img
            src="https://img.freepik.com/premium-photo/thoughtful-bearded-man-searching-job_780608-10180.jpg"
            alt="Job Search"
            className="jobsearch-image"
          />
          <h1 className="jobsearch-title">Job Search</h1>
        </div>

        {/* Job Listings */}
        <div className="job-listings">
          {jobs.map((job) => (
            <div key={job.id} className="job-card">
              <h2>{job.title}</h2>
              <p><strong>Company:</strong> {job.company}</p>
              <p><strong>Location:</strong> {job.location}</p>
              <p><strong>Type:</strong> {job.type}</p>
              <button
                className="apply-btn"
                onClick={() => alert(`Applied for ${job.title} at ${job.company}`)}
              >
                Apply
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default JobSearch;
