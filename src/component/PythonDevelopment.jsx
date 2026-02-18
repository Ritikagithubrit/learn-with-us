import React from "react";
import "./WebDevelopment.css";
import { Link } from "react-router-dom";

export default function PythonDevelopment() {
  return (
    <section className="webdev-page">

      {/* ===== HERO SECTION ===== */}
      <div className="hero-section">
        <div className="hero-container">

          <div className="hero-left">
            <h1>
              Professional <br />
              <span>Python Development</span>
            </h1>
          </div>

          <div className="hero-right">
            <p>
              Master Python from fundamentals to advanced concepts,
              build REST APIs using Django / Flask and work on
              real-world industry-level backend projects.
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
          <p>Hands-on Experience</p>
        </div>
        <div className="stat-box">
          <h3>Django / Flask</h3>
          <p>Framework Training</p>
        </div>
        <div className="stat-box">
          <h3>Live Project</h3>
          <p>Industry Exposure</p>
        </div>
      </div>

      {/* ===== CURRICULUM ===== */}
      <div className="curriculum-section" id="curriculum">
        <h2>Course Curriculum</h2>

        <div className="module">
          <h4>Module 1 – Python Fundamentals</h4>
          <ul>
            <li>Variables & Data Types</li>
            <li>Loops & Conditional Statements</li>
            <li>Functions & Modules</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 2 – OOP & Advanced Concepts</h4>
          <ul>
            <li>Classes & Objects</li>
            <li>Inheritance & Polymorphism</li>
            <li>File Handling & Exception Handling</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 3 – Django / Flask</h4>
          <ul>
            <li>Project Setup</li>
            <li>MVC / MVT Architecture</li>
            <li>Database Integration</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 4 – REST API Development</h4>
          <ul>
            <li>API Creation</li>
            <li>Authentication</li>
            <li>CRUD Operations</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 5 – Live Industry Project</h4>
          <ul>
            <li>Project Architecture</li>
            <li>Deployment</li>
            <li>Production Optimization</li>
          </ul>
        </div>
      </div>

      {/* ===== PROJECT SECTION ===== */}
      <div className="projects-section">
        <h2>Real World Projects</h2>
        <div className="project-grid">
          <div className="project-card">Blog Application</div>
          <div className="project-card">E-commerce Backend</div>
          <div className="project-card">REST API Server</div>
          <div className="project-card">Admin Panel System</div>
        </div>
      </div>

      {/* ===== CTA ===== */}
      <div className="cta-section">
        <h2>Ready to Become a Python Developer?</h2>
        <Link to="/free-demo" className="primary-btn">
          Enroll Now
        </Link>
      </div>

    </section>
  );
}
