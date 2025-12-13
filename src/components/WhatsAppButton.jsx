// src/components/WhatsAppButton.jsx
import React from "react";
import openWhatsApp from "../utils/whatsapp";

export default function WhatsAppButton() {
  return (
    <button
      onClick={() => openWhatsApp("General Inquiry")}
      style={{
        position: "fixed",
        bottom: 30,
        right: 30,
        backgroundColor: "#25D366",
        color: "white",
        width: 60,
        height: 60,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.8rem",
        boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
        border: "none",
        cursor: "pointer",
        zIndex: 1000,
      }}
    >
      <i className="fab fa-whatsapp"></i>
    </button>
  );
}
