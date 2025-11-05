import React from "react";
import { Link } from "react-router-dom";

function Home() {
  const styles = {
    container: {
      fontFamily: "Arial, sans-serif",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundImage: "url('https://wallpapercave.com/wp/wp9156904.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      color: "white",
      textShadow: "1px 1px 4px rgba(0,0,0,0.7)",
      padding: "20px",
      flexDirection: "column",
    },
    card: {
      background: "rgba(0, 0, 0, 0.7)",
      padding: "30px",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
      textAlign: "center",
      width: "350px",
    },
    buttons: { marginTop: "20px", display: "flex", justifyContent: "space-around" },
    btn: {
      padding: "10px 20px",
      border: "none",
      borderRadius: "5px",
      background: "#333",
      color: "white",
      fontSize: "16px",
      cursor: "pointer",
      transition: "background 0.3s ease",
      textDecoration: "none",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>Welcome to My Job Portal 🚀</h1>
        <p>This is the Home Page.</p>
        <div style={styles.buttons}>
          <Link to="/login" style={styles.btn}>Login</Link>
          <Link to="/register" style={styles.btn}>Register</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
