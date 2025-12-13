import React from "react";
import logo from "../assets/logo.jpg"; // Adjust path as needed

export default function Header() {
  return (
    <header
      style={{
        backgroundColor: "#160066",
        color: "white",
        padding: "1rem 0",
        position: "fixed",
        width: "100%",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 20px",
        }}
      >
        {/* Logo + Company Name */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img
            src={logo}
            alt="T.E.S.S Logo"
            style={{ height: "50px" }}
          />
          <span style={{ fontSize: "1.4rem", fontWeight: "bold" }}>
            Talon Electrical & Solar Solutions Ltd
          </span>
        </div>

        {/* Navbar */}
        <nav>
          <ul
            style={{
              display: "flex",
              listStyle: "none",
              gap: "25px",
              margin: 0,
              padding: 0,
            }}
          >
            <li>
              <a href="#home" style={{ color: "white", textDecoration: "none" }}>Home</a>
            </li>
            <li>
              <a href="#products" style={{ color: "white", textDecoration: "none" }}>Products</a>
            </li>
            <li>
              <a href="#solutions" style={{ color: "white", textDecoration: "none" }}>Solutions</a>
            </li>
            <li>
              <a href="#about" style={{ color: "white", textDecoration: "none" }}>About</a>
            </li>
            <li>
              <a href="#contact" style={{ color: "white", textDecoration: "none" }}>Contact</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
