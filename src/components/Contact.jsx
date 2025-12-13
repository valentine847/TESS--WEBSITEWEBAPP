import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill in all fields.");
      return;
    }

    // Open user's email client
    const mailtoLink = `mailto:electricaltalon@gmail.com?subject=Message from ${encodeURIComponent(
      form.name
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    )}`;

    window.location.href = mailtoLink;

    // Reset form
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" style={{ padding: "5rem 0", background: "#f5f5f5" }}>
      <h2 style={{ textAlign: "center", color: "#160066" }}>
        Contact Us
      </h2>

      <div
        style={{
          maxWidth: "800px",
          margin: "2rem auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "30px",
          padding: "0 20px",
        }}
      >
        {/* Contact Info */}
        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <p><strong>Phone:</strong> +254 792 290 282</p>
          <p><strong>Email:</strong> electricaltalon@gmail.com</p>
          <p><strong>Location:</strong> Eldoret, Kenya</p>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <div style={{ marginBottom: "15px" }}>
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your email"
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
              rows="5"
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            style={{
              background: "#160066",
              color: "white",
              padding: "12px 20px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              width: "100%",
              fontSize: "1rem",
            }}
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "5px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "0.95rem",
};
