import React from "react";
import aboutus from "../assets/aboutus.jpg";

export default function About() {
  return (
    <section id="about" style={{ padding: "5rem 0", background: "#fff" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 20px",
          alignItems: "center",
        }}
      >
        {/* Image */}
        <img
          src={aboutus}
          alt="About Talon Electrical & Solar Solutions"
          style={{
            width: "100%",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        />

        {/* Content */}
        <div>
          <h2 style={{ color: "#160066", marginBottom: "15px" }}>
            About Us
          </h2>

          <p style={{ lineHeight: "1.7", marginBottom: "15px" }}>
            We are a leading provider of energy, security, and water drilling &
            installation solutions in Kenya, with over 3 years of experience in
            the industry. Our team of certified professionals delivers
            high-quality products and exceptional service to our customers.
          </p>

          <ul style={{ paddingLeft: "20px", lineHeight: "1.8" }}>
            <li>Certified technicians and engineers</li>
            <li>High-quality products from trusted brands</li>
            <li>Customized solutions to meet your needs</li>
            <li>Excellent customer support and after-sales service</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
