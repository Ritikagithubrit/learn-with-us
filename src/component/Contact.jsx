import React, { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const whatsappNumber = "7888328778"; // Your WhatsApp number

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `Hello, I am ${formData.name}. My email is ${formData.email}, phone number is ${formData.phone}. I am interested in the ${formData.course} course. Message: ${formData.message}`;

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappLink, "_blank");

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      course: "",
      message: "",
    });
  };

  return (
    <section className="contact-page">

      <div className="contact-hero">
        <div className="contact-hero-inner">
          <h1>Get In Touch</h1>
          <p>We’d love to help you start your tech journey 🚀</p>
        </div>
      </div>

      {/* ===== CONTACT SECTION ===== */}
      <div className="contact-container">

        {/* LEFT INFO */}
        <div className="contact-info">
          <div className="info-card">
            <h3>📍 Address</h3>
            <p>Shiriji Info Tech, Mohali</p>
          </div>

          <div className="info-card">
            <h3>📞 Phone</h3>
            <p>7888328778</p>
          </div>

          <div className="info-card">
            <h3>📧 Email</h3>
            <p>info@yourinstitute.com</p>
          </div>

          <div className="info-card">
            <h3>🕒 Working Hours</h3>
            <p>Mon - Sat : 9AM - 7PM</p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="contact-form">
          <h2>Send Message</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              required
            >
              <option value="">Select Course</option>
              <option>Web Development</option>
              <option>Data Structure</option>
              <option>Backend Development</option>
              <option>React & Frontend</option>
              <option>Python Development</option>
              <option>Java Full Stack</option>
            </select>

            <textarea
              name="message"
              rows="4"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
            ></textarea>

            <button type="submit" className="contact-btn">
              Send Message
            </button>
          </form>
        </div>

      </div>

    </section>
  );
}
