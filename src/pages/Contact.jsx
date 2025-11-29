import React, { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Your WhatsApp number with country code (replace +91XXXXXXXXXX)
  const whatsappNumber = "+919876543210";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !message) return;

    // Construct WhatsApp message
    const text = `Hello! My name is ${name} (${email}).\n\nMessage: ${message}`;

    // Encode the message for URL
    const whatsappURL = `https://wa.me/${whatsappNumber.replace(
      /[^0-9]/g,
      ""
    )}?text=${encodeURIComponent(text)}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank");
    
    // Clear form
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="page contact-page">
      <h1>Contact Us</h1>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        ></textarea>
        <button type="submit">Send via WhatsApp</button>
      </form>
    </div>
  );
}
