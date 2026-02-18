import React from "react";
import "./WebDevelopment.css";
import { Link } from "react-router-dom";

export default function WebDevelopment() {
  return (
    <section className="webdev-page">

      {/* ===== HERO SECTION ===== */}
     {/* ===== HERO SECTION ===== */}
<div className="hero-section">
  <div className="hero-container">

    <div className="hero-left">
      <h1>
        Full Stack <br />
        <span>Web Development</span>
      </h1>
    </div>

    <div className="hero-right">
      <p>
        Become a Job-Ready Full Stack Developer by mastering
        HTML, CSS, JavaScript, React, Node.js & MongoDB
        with real-world projects.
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
          <h3>4-6 Months</h3>
          <p>Course Duration</p>
        </div>
        <div className="stat-box">
          <h3>6+ Projects</h3>
          <p>Hands-on Experience</p>
        </div>
        <div className="stat-box">
          <h3>100%</h3>
          <p>Placement Support</p>
        </div>
        <div className="stat-box">
          <h3>Live Classes</h3>
          <p>Expert Mentors</p>
        </div>
      </div>

      {/* ===== CURRICULUM ===== */}
      <div className="curriculum-section" id="curriculum">
        <h2>Course Curriculum</h2>

        <div className="module">
          <h4>Module 1 – Frontend Basics</h4>
          <ul>
            <li>HTML5, CSS3, Responsive Design</li>
            <li>Flexbox & Grid</li>
            <li>Bootstrap / Tailwind</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 2 – JavaScript Advanced</h4>
          <ul>
            <li>ES6+, DOM Manipulation</li>
            <li>Async/Await & APIs</li>
            <li>Mini Projects</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 3 – React Development</h4>
          <ul>
            <li>Hooks & State Management</li>
            <li>Routing</li>
            <li>Full React Project</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 4 – Backend Development</h4>
          <ul>
            <li>Node.js & Express</li>
            <li>Authentication & JWT</li>
            <li>REST APIs</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 5 – Database & Deployment</h4>
          <ul>
            <li>MongoDB & Mongoose</li>
            <li>Production Deployment</li>
            <li>Hosting on Render / Vercel</li>
          </ul>
        </div>
      </div>

      {/* ===== PROJECTS SECTION ===== */}
      <div className="projects-section">
        <h2>Real World Projects</h2>
        <div className="project-grid">
          <div className="project-card">E-commerce Website</div>
          <div className="project-card">Job Portal App</div>
          <div className="project-card">Admin Dashboard</div>
          <div className="project-card">Social Media App</div>
        </div>
      </div>

      {/* ===== CTA ===== */}
      <div className="cta-section">
        <h2>Ready to Become a Full Stack Developer?</h2>
        <Link to="/free-demo" className="primary-btn">
          Enroll Now
        </Link>
      </div>

    </section>
  );
}
