import React from "react";

function ApplyJob() {
  const jobs = [
    { id: 1, title: "Frontend Developer", company: "Tech Solutions", location: "Bangalore", type: "Full-time", salary: "₹6 - 8 LPA" },
    { id: 2, title: "Backend Developer", company: "CodeWorks", location: "Hyderabad", type: "Part-time", salary: "₹25,000/month" },
    { id: 3, title: "Mobile App Developer", company: "Appify", location: "Remote", type: "Internship", salary: "₹15,000/month" },
    { id: 4, title: "Cloud Engineer", company: "CloudNet", location: "Chennai", type: "Full-time", salary: "₹10 - 15 LPA" }
  ];

  // Styles in JS object
  const styles = {
    container: {
      maxWidth: "1000px",
      margin: "50px auto",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
    },
    header: {
      textAlign: "center",
      marginBottom: "30px",
    },
    title: {
      fontSize: "2rem",
      color: "#2c3e50",
    },
    banner: {
      textAlign: "center",
      marginBottom: "20px",
    },
    image: {
      maxWidth: "100%",
      borderRadius: "12px",
      boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
    },
    listings: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
      gap: "20px",
    },
    card: {
      background: "#f4f9ff",
      borderRadius: "12px",
      padding: "20px",
      boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
    },
    cardHover: {
      transform: "translateY(-5px)",
      boxShadow: "0px 6px 15px rgba(0,0,0,0.25)",
    },
    jobTitle: {
      marginBottom: "10px",
      color: "#34495e",
    },
    jobText: {
      margin: "5px 0",
      fontSize: "14px",
      color: "#555",
    },
    salary: {
      color: "#27ae60",
      fontWeight: "bold",
    },
    button: {
      marginTop: "15px",
      backgroundColor: "#3498db",
      color: "white",
      padding: "10px 15px",
      border: "none",
      borderRadius: "8px",
      fontSize: "14px",
      fontWeight: "bold",
      cursor: "pointer",
      transition: "background 0.3s ease",
    },
  };

  return (
    <div style={styles.container}>
      {/* Banner Image */}
      <div style={styles.banner}>
        <img
          src="https://thumbs.dreamstime.com/z/dream-job-background-concept-word-cloud-chalkboard-45430275.jpg"
          alt="Dream Job"
          style={styles.image}
        />
      </div>

      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>Apply for Jobs</h1>
      </div>

      {/* Job Listings */}
      <div style={styles.listings}>
        {jobs.map((job) => (
          <div
            key={job.id}
            style={styles.card}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow = styles.cardHover.boxShadow)
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow = styles.card.boxShadow)
            }
          >
            <h2 style={styles.jobTitle}>{job.title}</h2>
            <p style={styles.jobText}>
              <strong>Company:</strong> {job.company}
            </p>
            <p style={styles.jobText}>
              <strong>Location:</strong> {job.location}
            </p>
            <p style={styles.jobText}>
              <strong>Type:</strong> {job.type}
            </p>
            <p style={{ ...styles.jobText, ...styles.salary }}>
              <strong>Salary:</strong> {job.salary}
            </p>
            <button
              style={styles.button}
              onClick={() => alert(`Applied for ${job.title} at ${job.company}`)}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#2980b9")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#3498db")}
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ApplyJob;
