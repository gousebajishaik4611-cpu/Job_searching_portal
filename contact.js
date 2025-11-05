import React from "react";

function Contact() {
  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>📞 Contact Us</h1>

      <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "left" }}>
        <h3>Our Office</h3>
        <p><strong>Address:</strong> 123 Tech Park, Hitech City, Hyderabad, India</p>
        <p><strong>Email:</strong> support@jobportal.com</p>
        <p><strong>Phone:</strong> +91 98765 43210</p>
        <p><strong>Working Hours:</strong> Mon - Fri, 9:00 AM - 6:00 PM</p>

        <h3 style={{ marginTop: "30px" }}>Send us a Message</h3>
        <form style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <input
            type="text"
            placeholder="Your Name"
            required
            style={inputStyle}
          />
          <input
            type="email"
            placeholder="Your Email"
            required
            style={inputStyle}
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            required
            style={inputStyle}
          />
          <button type="submit" style={buttonStyle}>
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "5px",
  fontSize: "14px",
};

const buttonStyle = {
  padding: "12px",
  background: "#333",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "16px",
};

export default Contact;
