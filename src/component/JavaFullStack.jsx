import React from "react";
import { Link } from "react-router-dom";
import "./WebDevelopment.css";


export default function JavaFullStack() {
  return (
    <section className="webdev-page">

      {/* ===== HERO SECTION ===== */}
      <div className="hero-section">
        <div className="hero-container">

          <div className="hero-left">
            <h1>
              Java <br />
              <span>Full Stack Development</span>
            </h1>
          </div>

          <div className="hero-right">
            <p>
              Become a professional Java Full Stack Developer by mastering
              Core Java, Spring Boot, Hibernate, MySQL and building
              enterprise-level real-world applications.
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
          <h3>4 Months</h3>
          <p>Course Duration</p>
        </div>
        <div className="stat-box">
          <h3>6+ Projects</h3>
          <p>Hands-on Experience</p>
        </div>
        <div className="stat-box">
          <h3>Spring Boot</h3>
          <p>Enterprise Framework</p>
        </div>
        <div className="stat-box">
          <h3>Live Project</h3>
          <p>Industry Ready</p>
        </div>
      </div>

      {/* ===== CURRICULUM ===== */}
      <div className="curriculum-section" id="curriculum">
        <h2>Course Curriculum</h2>

        <div className="module">
          <h4>Module 1 – Core Java & OOP</h4>
          <ul>
            <li>Java Fundamentals</li>
            <li>OOP Concepts</li>
            <li>Collections Framework</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 2 – Advanced Java</h4>
          <ul>
            <li>Exception Handling</li>
            <li>Multithreading</li>
            <li>File Handling</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 3 – Spring Boot</h4>
          <ul>
            <li>Spring Core</li>
            <li>REST API Development</li>
            <li>Security & Authentication</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 4 – Hibernate & MySQL</h4>
          <ul>
            <li>ORM Concepts</li>
            <li>Database Integration</li>
            <li>CRUD Operations</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 5 – Enterprise Project</h4>
          <ul>
            <li>Project Architecture</li>
            <li>Deployment</li>
            <li>Production Optimization</li>
          </ul>
        </div>
      </div>

      {/* ===== PROJECT SECTION ===== */}
      <div className="projects-section">
        <h2>Enterprise Level Projects</h2>
        <div className="project-grid">
          <div className="project-card">E-commerce Application</div>
          <div className="project-card">Banking Management System</div>
          <div className="project-card">REST API Backend</div>
          <div className="project-card">Admin Management Portal</div>
        </div>
      </div>

      {/* ===== CTA ===== */}
      <div className="cta-section">
        <h2>Ready to Become a Java Full Stack Developer?</h2>
        <Link to="/free-demo" className="primary-btn">
          Enroll Now
        </Link>
      </div>

    </section>
  );
}
