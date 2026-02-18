import React from "react";
import { Link } from "react-router-dom";
import "./BeginnerProgram.css";

export default function BeginnerProgram() {
  return (
    <div className="beginner-page">

      {/* HERO */}
      <section className="beginner-hero">
        <h1>🟢 Beginner to Job-Ready Program</h1>
        <p>No coding background? No problem. Start from scratch 🚀</p>
        <Link to="/free-demo" className="enroll-btn">
          Start Free Demo
        </Link>
      </section>

      {/* WHAT YOU WILL LEARN */}
      <section className="beginner-section">
        <h2>What You Will Learn</h2>
        <div className="beginner-grid">
          <div className="beginner-card">Programming Basics</div>
          <div className="beginner-card">HTML, CSS & JavaScript</div>
          <div className="beginner-card">React Development</div>
          <div className="beginner-card">Backend Fundamentals</div>
          <div className="beginner-card">Real World Projects</div>
          <div className="beginner-card">Interview Preparation</div>
        </div>
      </section>

      {/* ROADMAP */}
      <section className="beginner-section">
        <h2>Step-by-Step Roadmap</h2>
        <ul className="roadmap">
          <li>Month 1 – Logic Building + Basics</li>
          <li>Month 2 – Frontend Development</li>
          <li>Month 3 – Backend + Database</li>
          <li>Month 4 – Projects + Placement Prep</li>
        </ul>
      </section>

      {/* SUPPORT SECTION */}
      <section className="beginner-support">
        <h2>Full Support System</h2>
        <p>Live Classes • Doubt Support • Recorded Backup • Mentor Guidance</p>
        <h3>Become Job-Ready in 4 Months 🚀</h3>
      </section>

    </div>
  );
}
