import React from "react";

export default function Hero() {
  return (
    <section id="home" style={{
      height:"100vh",
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      color:"white",
      textAlign:"center",
      paddingTop:"80px",
      background:"linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1509391366360-2e959784a276?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80') center/cover no-repeat"
    }}>
      <div>
        <h1 style={{fontSize:"3rem", marginBottom:"1rem"}}>Premium Electronics & Solar Solutions</h1>
        <p style={{fontSize:"1.2rem", marginBottom:"2rem"}}>High-quality generators, solar panels, and CCTV systems for homes and businesses across Kenya</p>
      </div>
    </section>
  );
}
