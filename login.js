import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const credentials = [{ email: "user@example.com", password: "password123" }];
    const isValid = credentials.some(c => c.email === email && c.password === password);
    if (isValid) { alert("Login successful!"); navigate("/"); }
    else { alert("Invalid credentials"); }
  };

  return (
    <div style={containerStyle}>
      <div style={formStyle}>
        <h1>Login</h1>
        <form onSubmit={handleLogin}>
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} required />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={inputStyle} required />
          <button type="submit" style={buttonStyle}>Login</button>
        </form>
        <p>Don't have an account? <Link to="/register" style={linkStyle}>Register here</Link></p>
        <p><Link to="/" style={linkStyle}>⬅ Back to Home</Link></p>
      </div>
    </div>
  );
}

const containerStyle = { minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f4f4f9", fontFamily: "Arial, sans-serif" };
const formStyle = { background: "white", padding: "30px", borderRadius: "10px", boxShadow: "0 4px 10px rgba(0,0,0,0.2)", textAlign: "center", width: "300px" };
const inputStyle = { width: "100%", padding: "10px", margin: "10px 0", border: "1px solid #ccc", borderRadius: "5px", boxSizing: "border-box" };
const buttonStyle = { width: "100%", padding: "12px", border: "none", borderRadius: "5px", background: "#333", color: "white", fontSize: "16px", cursor: "pointer", marginTop: "10px" };
const linkStyle = { color: "#ff4081", textDecoration: "none" };

export default Login;
