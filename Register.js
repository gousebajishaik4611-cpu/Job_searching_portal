import React from "react";
import { Link } from "react-router-dom";

function Register() {
  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1>Register</h1>
        <form>
          <input type="text" placeholder="Full Name" style={inputStyle} required />
          <input type="email" placeholder="Email" style={inputStyle} required />
          <input type="password" placeholder="Password" style={inputStyle} required />
          <button type="submit" style={buttonStyle}>Register</button>
        </form>
        <p>Already have an account? <Link to="/login" style={linkStyle}>Login here</Link></p>
        <p><Link to="/" style={linkStyle}>⬅ Back to Home</Link></p>
      </div>
    </div>
  );
}

const containerStyle = { margin: 0, fontFamily: "Arial, sans-serif", background: "#f4f4f9", display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" };
const cardStyle = { background: "white", padding: "30px", borderRadius: "10px", boxShadow: "0 4px 10px rgba(0,0,0,0.2)", textAlign: "center", width: "350px" };
const inputStyle = { width: "90%", padding: "10px", margin: "10px 0", border: "1px solid #ccc", borderRadius: "5px" };
const buttonStyle = { width: "100%", padding: "10px", border: "none", borderRadius: "5px", background: "#333", color: "white", fontSize: "16px", cursor: "pointer" };
const linkStyle = { color: "#ff4081", textDecoration: "none" };

export default Register;
