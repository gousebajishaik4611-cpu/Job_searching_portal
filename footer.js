import React from "react";

function Footer() {
  return (
    <footer style={{ textAlign: "center", padding: "15px", background: "#333", color: "#fff" }}>
      © {new Date().getFullYear()} My Project. All rights reserved.
    </footer>
  );
}

export default Footer;
