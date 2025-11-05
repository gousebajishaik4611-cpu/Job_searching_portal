import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "#0d6efd",
      padding: "10px 20px",
    },
    logo: { color: "#fff", fontSize: "1.5rem", fontWeight: "bold", textDecoration: "none" },
    navLinks: { listStyle: "none", display: "flex", gap: "15px", margin: 0, padding: 0 },
    link: { color: "#fff", textDecoration: "none", transition: "0.3s" },
  };

  return (
    <nav style={styles.navbar}>
      <div>
        <Link to="/" style={styles.logo}>Job Portal</Link>
      </div>
      <ul style={styles.navLinks}>
        <li><Link to="/" style={styles.link}>Home</Link></li>
        <li><Link to="/jobs" style={styles.link}>Jobs</Link></li>
        <li><Link to="/apply" style={styles.link}>Apply</Link></li>
        <li><Link to="/contact" style={styles.link}>Contact</Link></li>
        <li><Link to="/login" style={styles.link}>Login</Link></li>
        <li><Link to="/register" style={styles.link}>Register</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
