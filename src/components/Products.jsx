import React from "react";

// Image imports (MATCH assets exactly)
import generator from "../assets/generator.jpg";
import solar from "../assets/solar.jpg";
import waterDrilling from "../assets/waterdrilling.jpg";
import tenk from "../assets/tenk.jpg";

export default function Products() {
  const items = [
    {
      img: generator,
      title: "Generators",
      desc: "Reliable backup power solutions.",
      price: "Ksh 50,000",
    },
    {
      img: solar,
      title: "Solar Panels",
      desc: "Reduce electricity bills with clean energy.",
      price: "Ksh 120,000",
    },
    {
      img: waterDrilling,
      title: "Water Drilling",
      desc: "Professional drilling and installation.",
      price: "Ksh 300,000",
    },
    {
      img: tenk,
      title: "Water Tanks",
      desc: "Durable tanks for home & commercial use.",
      price: "Ksh 40,000",
    },
  ];

  return (
    <section id="products" style={{ padding: "5rem 0" }}>
      <h2 style={{ textAlign: "center", color: "#160066" }}>Our Products</h2>

      <div
        style={{
          maxWidth: "1100px",
          margin: "3rem auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
        }}
      >
        {items.map((item, idx) => (
          <div
            key={idx}
            style={{
              background: "white",
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <img
              src={item.img}
              alt={item.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
              }}
            />
            <div style={{ padding: "15px", flex: "1" }}>
              <h3 style={{ color: "#160066" }}>{item.title}</h3>
              <p>{item.desc}</p>
              <p
                style={{
                  fontWeight: "bold",
                  marginTop: "10px",
                  color: "#FFD700", // Yellow color
                }}
              >
                Price: {item.price}
              </p>
            </div>
            <div style={{ padding: "0 15px 15px" }}>
              <button
                style={{
                  width: "100%",
                  padding: "10px",
                  backgroundColor: "#160066",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
                onClick={() => alert(`Inquire about ${item.title}`)}
              >
                Inquire Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
