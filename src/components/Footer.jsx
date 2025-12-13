import React, { useState } from "react";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaTiktok, 
  FaLinkedinIn, 
  FaInstagram 
} from "react-icons/fa";

import logo from "../assets/logo.jpg";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email address.");
      return;
    }

    alert(`Subscribed successfully with ${email}`);
    setEmail("");
  };

  return (
    <footer
      style={{
        backgroundColor: "#160066",
        color: "white",
        padding: "4rem 1.5rem 2rem",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "40px",
        }}
      >
        {/* Brand */}
        <div>
          <img src={logo} alt="T.E.S.S Logo" style={{ height: "80px" }} />
          <p style={{ marginTop: "15px", lineHeight: "1.6" }}>
            Your trusted partner for energy and security in Kenya.
          </p>

          {/* Social Icons */}
          <div style={{ display: "flex", gap: "15px", marginTop: "20px" }}>
            <SocialIcon icon={<FaFacebookF />} />
            <SocialIcon icon={<FaTwitter />} />
            <SocialIcon icon={<FaTiktok />} />
            <SocialIcon icon={<FaLinkedinIn />} />
            <SocialIcon icon={<FaInstagram />} />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={titleStyle}>Quick Links</h4>
          <ul style={listStyle}>
            <li><a href="#home" style={linkStyle}>Home</a></li>
            <li><a href="#products" style={linkStyle}>Products</a></li>
            <li><a href="#solutions" style={linkStyle}>Solutions</a></li>
            <li><a href="#about" style={linkStyle}>About</a></li>
            <li><a href="#contact" style={linkStyle}>Contact</a></li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h4 style={titleStyle}>Products</h4>
          <ul style={listStyle}>
            <li>Solar Panels</li>
            <li>Generators</li>
            <li>Water Drilling</li>
            <li>Water Tanks</li>
            <li>CCTV Systems</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 style={titleStyle}>Newsletter</h4>
          <p style={{ marginBottom: "15px" }}>
            Subscribe to get latest updates & offers.
          </p>

          <form onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "none",
                marginBottom: "10px",
              }}
            />
            <button
              type="submit"
              style={{
                width: "100%",
                background: "#ddba2c",
                color: "#160066",
                border: "none",
                padding: "10px",
                borderRadius: "6px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom */}
      <div
        style={{
          textAlign: "center",
          marginTop: "3rem",
          borderTop: "1px solid rgba(255,255,255,0.2)",
          paddingTop: "1rem",
          fontSize: "0.9rem",
        }}
      >
        © {new Date().getFullYear()} Talon Electrical & Solar Solutions. All rights reserved.
      </div>
    </footer>
  );
}

function SocialIcon({ icon }) {
  return (
    <div
      style={{
        background: "#ddba2c",
        color: "#160066",
        width: "35px",
        height: "35px",
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
      }}
    >
      {icon}
    </div>
  );
}

const titleStyle = {
  marginBottom: "15px",
  color: "#ddba2c",
};

const listStyle = {
  listStyle: "none",
  padding: 0,
  lineHeight: "2",
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
};
