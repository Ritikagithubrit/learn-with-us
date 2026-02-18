import React from "react";
import { Link } from "react-router-dom";
import "./Placement.css";

export default function Placement() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="place-hero">
        <div className="place-hero-inner">
          <h1>Crack Top Company Placements with Confidence 🚀</h1>
          <p>
            Aptitude + DSA + Mock Interviews + Resume Building + HR Training
          </p>

          <div className="place-hero-btns">
            <Link to="/free-demo" className="btn primary">
              Start Preparation
            </Link>
            <Link to="/contact" className="btn ghost">
              Book Free Demo
            </Link>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="place-stats">
        <div className="stats-grid">
          <div className="stat-card">
            <h2>500+</h2>
            <p>Students Placed</p>
          </div>
          <div className="stat-card">
            <h2>150+</h2>
            <p>Companies Visited</p>
          </div>
          <div className="stat-card">
            <h2>95%</h2>
            <p>Success Rate</p>
          </div>
          <div className="stat-card">
            <h2>12 LPA</h2>
            <p>Highest Package</p>
          </div>
        </div>
      </section>

      {/* WHAT WE COVER */}
      <section className="place-section">
        <h2>What We Cover in Placement Prep</h2>

        <div className="place-grid">
          <div className="place-card">✔ Aptitude Training</div>
          <div className="place-card">✔ Logical Reasoning</div>
          <div className="place-card">✔ Data Structures & Algorithms</div>
          <div className="place-card">✔ Resume Building</div>
          <div className="place-card">✔ Mock Interviews</div>
          <div className="place-card">✔ HR Interview Preparation</div>
          <div className="place-card">✔ Communication Skills</div>
          <div className="place-card">✔ Real Company Questions</div>
        </div>
      </section>

      {/* COMPANY LOGOS */}
      <section className="place-dark">
        <h2>Our Students Placed In</h2>

        <div className="company-grid">
          <div className="company-card">TCS</div>
          <div className="company-card">Infosys</div>
          <div className="company-card">Wipro</div>
          <div className="company-card">Accenture</div>
          <div className="company-card">Capgemini</div>
          <div className="company-card">Amazon</div>
          <div className="company-card">Flipkart</div>
          <div className="company-card">HCL</div>
        </div>
      </section>
{/* INTERVIEW PROCESS */}
<section className="place-process">
  <h2 className="section-title">Interview Process Preparation</h2>

  <div className="process-timeline">

    <div className="process-item">
      <div className="process-circle">1</div>
      <div className="process-content">
        <h3>Online Test</h3>
        <p>Aptitude, Coding & Technical MCQs Practice</p>
      </div>
    </div>

    <div className="process-item">
      <div className="process-circle">2</div>
      <div className="process-content">
        <h3>Technical Interview</h3>
        <p>DSA, Projects & Core Concepts Discussion</p>
      </div>
    </div>

    <div className="process-item">
      <div className="process-circle">3</div>
      <div className="process-content">
        <h3>HR Round</h3>
        <p>Communication, Confidence & Personality Development</p>
      </div>
    </div>

    <div className="process-item">
      <div className="process-circle">4</div>
      <div className="process-content">
        <h3>Offer Letter</h3>
        <p>Salary Negotiation & Final Offer Guidance</p>
      </div>
    </div>

  </div>
</section>

      {/* TESTIMONIALS */}
      <section className="place-dark">
        <h2>Student Success Stories</h2>

        <div className="testimonial-grid">
          <div className="testimonial-card">
            ⭐⭐⭐⭐⭐
            <p>
              "Got placed in TCS after completing Placement Prep Program!"
            </p>
            <h4>- Rahul Sharma (4.5 LPA)</h4>
          </div>

          <div className="testimonial-card">
            ⭐⭐⭐⭐⭐
            <p>
              "Mock interviews boosted my confidence tremendously."
            </p>
            <h4>- Priya Verma (6 LPA)</h4>
          </div>

          <div className="testimonial-card">
            ⭐⭐⭐⭐⭐
            <p>
              "Best institute for DSA & placement guidance."
            </p>
            <h4>- Ankit Singh (8 LPA)</h4>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="place-cta">
        <h2>Your Dream Job is Just One Step Away 🚀</h2>
        <p>Join Our Placement Preparation Program Today</p>
<Link to="/placement-register" className="btn primary big">
  Join Placement Program
</Link>

      </section>
    </>
  );
}
