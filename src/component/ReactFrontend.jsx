import React from "react";
import "./WebDevelopment.css";
import { Link } from "react-router-dom";

export default function ReactFrontend() {
  return (
    <section className="webdev-page">

      {/* ===== HERO SECTION ===== */}
      <div className="hero-section">
        <div className="hero-container">

          <div className="hero-left">
            <h1>
              React & <br />
              <span>Frontend Mastery</span>
            </h1>
          </div>

          <div className="hero-right">
            <p>
              Master modern frontend development with React,
              Hooks, Routing, Redux, API Integration and
              build stunning, production-ready UI applications.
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
          <h3>2.5 Months</h3>
          <p>Course Duration</p>
        </div>
        <div className="stat-box">
          <h3>5+ Projects</h3>
          <p>Hands-on Experience</p>
        </div>
        <div className="stat-box">
          <h3>Redux</h3>
          <p>State Management</p>
        </div>
        <div className="stat-box">
          <h3>Modern UI</h3>
          <p>Industry Standards</p>
        </div>
      </div>

      {/* ===== CURRICULUM ===== */}
      <div className="curriculum-section" id="curriculum">
        <h2>Course Curriculum</h2>

        <div className="module">
          <h4>Module 1 – React Fundamentals</h4>
          <ul>
            <li>JSX & Components</li>
            <li>Props & State</li>
            <li>Event Handling</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 2 – React Hooks</h4>
          <ul>
            <li>useState & useEffect</li>
            <li>Custom Hooks</li>
            <li>Performance Optimization</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 3 – Routing & API Integration</h4>
          <ul>
            <li>React Router</li>
            <li>REST API Integration</li>
            <li>Axios & Fetch</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 4 – Redux & State Management</h4>
          <ul>
            <li>Redux Toolkit</li>
            <li>Global State Handling</li>
            <li>Async Thunks</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 5 – UI/UX & Portfolio Projects</h4>
          <ul>
            <li>UI/UX Best Practices</li>
            <li>Responsive Design</li>
            <li>Production Deployment</li>
          </ul>
        </div>
      </div>

      {/* ===== PROJECT SECTION ===== */}
      <div className="projects-section">
        <h2>Portfolio Projects</h2>
        <div className="project-grid">
          <div className="project-card">E-commerce Frontend</div>
          <div className="project-card">Admin Dashboard</div>
          <div className="project-card">Portfolio Website</div>
          <div className="project-card">API-Based Web App</div>
        </div>
      </div>

      {/* ===== CTA ===== */}
      <div className="cta-section">
        <h2>Ready to Master Modern Frontend Development?</h2>
        <Link to="/free-demo" className="primary-btn">
          Enroll Now
        </Link>
      </div>

    </section>
  );
}
