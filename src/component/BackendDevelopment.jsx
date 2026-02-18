import React from "react";
import "./WebDevelopment.css";
import { Link } from "react-router-dom";

export default function BackendDevelopment() {
  return (
    <section className="webdev-page">

      {/* ===== HERO SECTION ===== */}
      <div className="hero-section">
        <div className="hero-container">

          <div className="hero-left">
            <h1>
              Professional <br />
              <span>Backend Development</span>
            </h1>
          </div>

          <div className="hero-right">
            <p>
              Master Node.js, Express & MongoDB to build secure,
              scalable backend systems with authentication,
              APIs and real-world project architecture.
            </p>

            <div className="hero-buttons">
              <Link to="/free-demo" className="primary-btn">
                Book Free Demo
              </Link>
              <a href="#curriculum" className="outline-btn">
                View Curriculum
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* ===== STATS SECTION ===== */}
      <div className="stats-section">
        <div className="stat-box">
          <h3>3 Months</h3>
          <p>Course Duration</p>
        </div>
        <div className="stat-box">
          <h3>5+ Projects</h3>
          <p>Backend APIs</p>
        </div>
        <div className="stat-box">
          <h3>JWT</h3>
          <p>Authentication System</p>
        </div>
        <div className="stat-box">
          <h3>Deployment</h3>
          <p>Production Ready</p>
        </div>
      </div>

      {/* ===== CURRICULUM ===== */}
      <div className="curriculum-section" id="curriculum">
        <h2>Course Curriculum</h2>

        <div className="module">
          <h4>Module 1 – Node.js Fundamentals</h4>
          <ul>
            <li>Node.js Core Concepts</li>
            <li>Event Loop & Modules</li>
            <li>NPM & Project Setup</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 2 – Express Framework</h4>
          <ul>
            <li>Routing & Middleware</li>
            <li>REST API Development</li>
            <li>Error Handling</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 3 – Authentication & Security</h4>
          <ul>
            <li>JWT Authentication</li>
            <li>Password Hashing (bcrypt)</li>
            <li>Role-Based Access</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 4 – Database Integration</h4>
          <ul>
            <li>MongoDB & Mongoose</li>
            <li>Schema Design</li>
            <li>CRUD Operations</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 5 – Deployment & Architecture</h4>
          <ul>
            <li>Project Architecture</li>
            <li>Production Deployment</li>
            <li>Hosting on Render / VPS</li>
          </ul>
        </div>
      </div>

      {/* ===== PROJECT SECTION ===== */}
      <div className="projects-section">
        <h2>Real Backend Projects</h2>
        <div className="project-grid">
          <div className="project-card">Authentication System</div>
          <div className="project-card">REST API Server</div>
          <div className="project-card">Blog Backend</div>
          <div className="project-card">E-commerce Backend</div>
        </div>
      </div>

      {/* ===== CTA ===== */}
      <div className="cta-section">
        <h2>Ready to Become a Backend Developer?</h2>
        <Link to="/free-demo" className="primary-btn">
          Enroll Now
        </Link>
      </div>

    </section>
  );
}
