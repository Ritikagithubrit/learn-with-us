import React from "react";
import "./WebDevelopment.css";
import { Link } from "react-router-dom";

export default function DataStructure() {
  return (
    <section className="webdev-page">

      {/* ===== HERO SECTION ===== */}
      <div className="hero-section">
        <div className="hero-container">

          <div className="hero-left">
            <h1>
              Master <br />
              <span>Data Structures & Algorithms</span>
            </h1>
          </div>

          <div className="hero-right">
            <p>
              Crack coding interviews by mastering Arrays, Linked Lists,
              Stacks, Queues, Trees, Graphs & Dynamic Programming
              with structured roadmap and real interview problems.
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
          <h3>3-4 Months</h3>
          <p>Course Duration</p>
        </div>
        <div className="stat-box">
          <h3>250+ Problems</h3>
          <p>Hands-on Practice</p>
        </div>
        <div className="stat-box">
          <h3>Weekly</h3>
          <p>Mock Interviews</p>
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
          <h4>Module 1 – Programming Basics</h4>
          <ul>
            <li>Time & Space Complexity</li>
            <li>Basic Problem Solving</li>
            <li>Recursion Fundamentals</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 2 – Core Data Structures</h4>
          <ul>
            <li>Arrays & Strings</li>
            <li>Linked List</li>
            <li>Stack & Queue</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 3 – Trees & Heaps</h4>
          <ul>
            <li>Binary Trees</li>
            <li>Binary Search Tree</li>
            <li>Heap & Priority Queue</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 4 – Graphs & Algorithms</h4>
          <ul>
            <li>BFS & DFS</li>
            <li>Shortest Path Algorithms</li>
            <li>Topological Sorting</li>
          </ul>
        </div>

        <div className="module">
          <h4>Module 5 – Advanced DSA</h4>
          <ul>
            <li>Dynamic Programming</li>
            <li>Greedy Algorithms</li>
            <li>Interview Problem Patterns</li>
          </ul>
        </div>
      </div>


      {/* ===== PROJECTS / PRACTICE SECTION ===== */}
      <div className="projects-section">
        <h2>Practice & Interview Preparation</h2>
        <div className="project-grid">
          <div className="project-card">LeetCode Style Problems</div>
          <div className="project-card">Company-wise Questions</div>
          <div className="project-card">Mock Technical Interviews</div>
          <div className="project-card">Resume-Based DSA Guidance</div>
        </div>
      </div>


      {/* ===== CTA ===== */}
      <div className="cta-section">
        <h2>Ready to Crack Top Tech Companies?</h2>
        <Link to="/free-demo" className="primary-btn">
          Enroll Now
        </Link>
      </div>

    </section>
  );
}
