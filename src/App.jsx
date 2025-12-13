// App.jsx
import React, { useEffect } from "react";

// Components (fixed imports)
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Products from "./components/Products";

// Styles
import "./index.css";
import "./App.css";

// Images
import logo from "./assets/logo.jpg";

// Icons
import { FaSolarPanel, FaLock, FaBatteryFull, FaTools } from "react-icons/fa";

export default function App() {
  useEffect(() => {
    const anchors = document.querySelectorAll('a[href^="#"]');

    const handler = function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    };

    anchors.forEach((anchor) => anchor.addEventListener("click", handler));

    return () => {
      anchors.forEach((anchor) =>
        anchor.removeEventListener("click", handler)
      );
    };
  }, []);

  return (
    <div>
      {/* Header */}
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
          {/* Logo + Company Name + Subheading */}
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <img src={logo} alt="T.E.S.S Logo" style={{ height: "60px" }} />
            <div>
              <div style={{ fontSize: "1.4rem", fontWeight: "bold" }}>
                Talon Electrical & Solar Solutions Ltd
              </div>
              <div style={{ fontSize: "0.9rem", color: "#ddba2c" }}>
                Experts Electronics solutions for your home & business
              </div>
            </div>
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
                <a
                  href="#home"
                  style={{ color: "white", textDecoration: "none" }}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  style={{ color: "white", textDecoration: "none" }}
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#solutions"
                  style={{ color: "white", textDecoration: "none" }}
                >
                  Solutions
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  style={{ color: "white", textDecoration: "none" }}
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  style={{ color: "white", textDecoration: "none" }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
          paddingTop: "80px",
          background:
            "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1350&q=80') center/cover no-repeat",
        }}
      >
        <div>
          <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>
            Premium Electronics & Solar Solutions
          </h1>
          <p style={{ fontSize: "1.2rem", marginBottom: "2rem" }}>
            High-quality generators, solar panels, and CCTV systems for homes
            and businesses across Kenya
          </p>
          <button
            className="btn"
            onClick={() =>
              document
                .getElementById("products")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            Our Products
          </button>
        </div>
      </section>

      {/* Products Section */}
      <Products />

      {/* Solutions Section */}
      <section
        id="solutions"
        style={{ padding: "5rem 0", backgroundColor: "#f5f5f5" }}
      >
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <h2 style={{ color: "#160066", textAlign: "center" }}>Our Solutions</h2>
          <p style={{ marginTop: "1rem", textAlign: "center" }}>
            We offer reliable and modern electrical and solar solutions tailored
            for homes, commercial buildings, and industrial environments.
          </p>

          <div
            style={{
              marginTop: "3rem",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "25px",
            }}
          >
            {/* Solar System Installation */}
            <div
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "3rem", color: "#fbbf24", marginBottom: "10px" }}>
                <FaSolarPanel />
              </div>
              <h3 style={{ color: "#160066", fontWeight: "600", marginBottom: "10px" }}>
                Solar System Installation
              </h3>
              <p>
                Installation of solar panels, inverters, and backup systems to
                reduce electricity costs.
              </p>
            </div>

            {/* Electrical Wiring */}
            <div
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "3rem", color: "#3b82f6", marginBottom: "10px" }}>
                <FaTools />
              </div>
              <h3 style={{ color: "#160066", fontWeight: "600", marginBottom: "10px" }}>
                Electrical Wiring
              </h3>
              <p>Safe and certified wiring for homes, offices, and industrial buildings.</p>
            </div>

            {/* Generator Installation */}
            <div
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "3rem", color: "#10b981", marginBottom: "10px" }}>
                <FaBatteryFull />
              </div>
              <h3 style={{ color: "#160066", fontWeight: "600", marginBottom: "10px" }}>
                Generator Installation
              </h3>
              <p>Supply, installation, and maintenance of diesel and petrol generators.</p>
            </div>

            {/* CCTV Surveillance Systems */}
            <div
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "3rem", color: "#ef4444", marginBottom: "10px" }}>
                <FaLock />
              </div>
              <h3 style={{ color: "#160066", fontWeight: "600", marginBottom: "10px" }}>
                CCTV Surveillance Systems
              </h3>
              <p>Modern security camera installation to protect homes and businesses.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About, Contact, WhatsAppButton, Footer */}
      <About />
      <Contact />
      <WhatsAppButton />
      <Footer />
    </div>
  );
}
