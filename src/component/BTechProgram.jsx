import React from "react";
import "./BTechProgram.css";
import { Link } from "react-router-dom";

export default function BTechProgram() {
  return (
    <div className="btech-page">

      {/* HERO */}
      <section className="btech-hero">
        <h1>🎓 BTech Placement Program</h1>
        <p>From Semester Projects to Software Engineer 🚀</p>
        <Link to="/free-demo" className="enroll-btn">Book Free Demo</Link>
      </section>

      {/* PROGRAM HIGHLIGHTS */}
      <section className="btech-section">
        <h2>What You Will Get</h2>
        <div className="btech-grid">
          <div className="btech-card">Live Industry Projects</div>
          <div className="btech-card">Internship Certificate</div>
          <div className="btech-card">Resume + LinkedIn Optimization</div>
          <div className="btech-card">Mock Interviews</div>
          <div className="btech-card">DSA + Development Training</div>
          <div className="btech-card">Placement Assistance</div>
        </div>
      </section>

      {/* ROADMAP */}
      <section className="btech-section">
        <h2>Learning Roadmap</h2>
        <ul className="roadmap">
          <li>Month 1 – Web Fundamentals + Git</li>
          <li>Month 2 – Frontend (React)</li>
          <li>Month 3 – Backend + Database</li>
          <li>Month 4 – DSA + Interview Prep</li>
        </ul>
      </section>

      {/* CAREER OUTCOME */}
      <section className="btech-career">
        <h2>Career Outcome</h2>
        <p>Intern → Junior Developer → Software Engineer</p>
        <h3>Average Package: 4–8 LPA</h3>
      </section>

    </div>
  );
}
