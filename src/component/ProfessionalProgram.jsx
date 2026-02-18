import React from "react";
import { Link } from "react-router-dom";
import "./ProfessionalProgram.css";

export default function ProfessionalProgram() {
  return (
    <div className="pro-page">

      {/* HERO SECTION */}
      <section className="pro-hero">
        <h1>💼 Working Professionals Program</h1>
        <p>
          Upgrade your career with advanced programming skills.
          Designed specially for job holders & career switchers.
        </p>
        <Link to="/free-demo" className="pro-btn">
          Book Free 
        </Link>
      </section>

      {/* WHY THIS PROGRAM */}
      <section className="pro-section">
        <h2>Why This Program?</h2>

        <div className="pro-grid">
          <div className="pro-card">
            🚀 Career Switch Roadmap
            <p>Step-by-step transition from non-IT to IT industry.</p>
          </div>

          <div className="pro-card">
            🗓 Weekend Live Batches
            <p>Flexible timing for working professionals.</p>
          </div>

          <div className="pro-card">
            💻 Real Industry Projects
            <p>Build production-level applications.</p>
          </div>

          <div className="pro-card">
            🎯 Interview Preparation
            <p>DSA, System Design & mock interviews.</p>
          </div>
        </div>
      </section>

      {/* ROADMAP */}
      <section className="pro-section dark">
        <h2>4 Month Career Transformation Plan</h2>

        <ul className="pro-roadmap">
          <li>Month 1 – Programming + Logic Building</li>
          <li>Month 2 – Frontend + React Development</li>
          <li>Month 3 – Backend + Database + APIs</li>
          <li>Month 4 – Real Projects + Interview Prep</li>
        </ul>
      </section>

      {/* FINAL CTA */}
      <section className="pro-cta">
        <h2>Ready to Upgrade Your Career?</h2>
        <p>Join our professional program and switch to high-paying IT roles.</p>
        <Link to="/free-demo" className="pro-btn">
          Enroll Now
        </Link>
      </section>

    </div>
  );
}
