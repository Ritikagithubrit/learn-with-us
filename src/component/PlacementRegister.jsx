import React, { useState } from "react";
import "./PlacementRegister.css";

export default function PlacementRegister() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="register-page">

      {/* HERO */}
      <section className="register-hero">
        <h1>Join Our Placement Program</h1>
        <p>Get job-ready with mock interviews, resume building & company referrals.</p>
      </section>

      {/* BENEFITS */}
      <section className="register-benefits">
        <h2>Program Benefits</h2>
        <div className="benefits-grid">
          <div>✔ Resume Building</div>
          <div>✔ Live Mock Interviews</div>
          <div>✔ DSA Practice</div>
          <div>✔ HR Interview Training</div>
          <div>✔ 1-on-1 Mentorship</div>
          <div>✔ Company Referrals</div>
        </div>
      </section>

      {/* FORM */}
      <section className="register-form-section">
        <h2>Register Now</h2>

        {submitted ? (
          <div className="success-message">
            🎉 Thank you! We will contact you soon.
          </div>
        ) : (
          <form className="register-form" onSubmit={handleSubmit}>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
            <input type="tel" placeholder="Phone Number" required />
            
            <select required>
              <option value="">Select Course</option>
              <option>Java</option>
              <option>Python</option>
              <option>Web Development</option>
              <option>Data Structures</option>
            </select>

            <select required>
              <option value="">Skill Level</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>

            <textarea placeholder="Tell us about your goals..." rows="4"></textarea>

            <button type="submit" className="btn primary big">
              Submit Registration
            </button>
          </form>
        )}
      </section>

    </div>
  );
}
