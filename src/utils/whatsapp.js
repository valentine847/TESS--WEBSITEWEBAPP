// src/utils/whatsapp.js
export default function openWhatsApp(message = "Hello") {
  const phoneNumber = "254700000000"; // replace with your number
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
