import React from "react";
import { Link } from "react-router-dom";
import "./ExploreCourses.css";

export default function ExploreCourses() {
  return (
    <div className="explore-page">

      {/* ===== HERO ===== */}
      <section className="explore-hero">
        <div className="explore-hero-content">
          <h1>Explore Our Professional Courses</h1>
          <p>
            Industry-focused programs designed to make you job-ready with
            real-world projects and live mentorship.
          </p>
        </div>
      </section>

      {/* ===== COURSES GRID ===== */}
      <section className="explore-courses">
        <h2>Our Programs</h2>

        <div className="explore-grid">

          {/* Full Stack */}
          <div className="explore-card">
            <h3>Full Stack Web Development</h3>
            <p className="duration">Duration: 4-6 Months</p>

            <ul>
              <li>HTML, CSS, JavaScript</li>
              <li>React & Node.js</li>
              <li>MongoDB & REST APIs</li>
              <li>Deployment & Hosting</li>
              <li>6+ Real Projects</li>
            </ul>

            <div className="card-buttons">
             <Link to="/courses/web" className="btn-outline">View Curriculum</Link>

              <Link to="/free-demo" className="btn-primary">
                Book Demo
              </Link>
            </div>
          </div>

          {/* DSA */}
          <div className="explore-card">
            <h3>Data Structures & Algorithms</h3>
            <p className="duration">Duration: 3 Months</p>

            <ul>
              <li>Arrays, Linked List, Stack</li>
              <li>Trees, Graphs</li>
              <li>Dynamic Programming</li>
              <li>200+ Coding Questions</li>
              <li>Mock Interviews</li>
            </ul>

            <div className="card-buttons">
              <Link to="/courses/ds" className="btn-outline">
                View Curriculum
              </Link>
              <Link to="/free-demo" className="btn-primary">
                Book Demo
              </Link>
            </div>
          </div>

          {/* Backend */}
          <div className="explore-card">
            <h3>Backend Development</h3>
            <p className="duration">Duration: 3 Months</p>

            <ul>
              <li>Node.js & Express</li>
              <li>Authentication & JWT</li>
              <li>MongoDB & APIs</li>
              <li>Project Architecture</li>
              <li>Production Deployment</li>
            </ul>

            <div className="card-buttons">
              <Link to="/courses/backend" className="btn-outline">
                View Curriculum
              </Link>
              <Link to="/free-demo" className="btn-primary">
                Book Demo
              </Link>
            </div>
          </div>

          {/* React */}
          <div className="explore-card">
            <h3>React & Frontend Mastery</h3>
            <p className="duration">Duration: 2.5 Months</p>

            <ul>
              <li>React Hooks & Routing</li>
              <li>Redux & State Management</li>
              <li>API Integration</li>
              <li>UI/UX Best Practices</li>
              <li>Portfolio Projects</li>
            </ul>

            <div className="card-buttons">
              <Link to="/courses/react" className="btn-outline">
                View Curriculum
              </Link>
              <Link to="/free-demo" className="btn-primary">
                Book Demo
              </Link>
            </div>
          </div>
          {/* Python Development */}
<div className="explore-card">
  <h3>Python Development</h3>
  <p className="duration">Duration: 3 Months</p>

  <ul>
    <li>Python Fundamentals</li>
    <li>OOP & Advanced Concepts</li>
    <li>Django / Flask</li>
    <li>REST API Development</li>
    <li>Live Industry Project</li>
  </ul>

  <div className="card-buttons">
    <Link to="/courses/python" className="btn-outline">
      View Curriculum
    </Link>
    <Link to="/free-demo" className="btn-primary">
      Book Demo
    </Link>
  </div>
</div>


{/* Java Development */}
<div className="explore-card">
  <h3>Java Full Stack Development</h3>
  <p className="duration">Duration: 4 Months</p>

  <ul>
    <li>Core Java + OOP</li>
    <li>Spring Boot</li>
    <li>Hibernate & MySQL</li>
    <li>REST APIs</li>
    <li>Enterprise Project</li>
  </ul>

  <div className="card-buttons">
    <Link to="/courses/java" className="btn-outline">
      View Curriculum
    </Link>
    <Link to="/free-demo" className="btn-primary">
      Book Demo
    </Link>
  </div>
</div>




        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="explore-why">
        <h2>Why Choose Us?</h2>

        <div className="why-grid">
          <div className="why-card">✔ Live Interactive Classes</div>
          <div className="why-card">✔ Industry Mentors</div>
          <div className="why-card">✔ Placement Support</div>
          <div className="why-card">✔ Resume + Mock Interviews</div>
          <div className="why-card">✔ Real-World Projects</div>
          <div className="why-card">✔ Certificate on Completion</div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="explore-cta">
        <h2>Ready to Start Your Tech Journey?</h2>
        <Link to="/free-demo" className="btn-primary big">
          Book Free Demo
        </Link>
      </section>
      

    </div>
  );
}
