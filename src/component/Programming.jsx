import React from "react";
import { Link } from "react-router-dom";
import "./Programming.css";

export default function Programming() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="prog-hero">
        <div className="prog-hero-inner">
          <h1>Master Programming & Build Your Tech Career 🚀</h1>
          <p>
            Live interactive classes, real-world projects & placement guidance
            for BTech / MTech students.
          </p>

          <div className="prog-hero-btns">
            <Link to="/free-demo" className="btn primary">
              Book Free Demo
            </Link>
          <Link className="btn ghost" to="/courses">
                          Explore Courses
                        </Link>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="prog-stats">
        <div className="stat-box">
          <h2>500+</h2>
          <p>Students Trained</p>
        </div>
        <div className="stat-box">
          <h2>50+</h2>
          <p>Live Projects</p>
        </div>
        <div className="stat-box">
          <h2>95%</h2>
          <p>Placement Support</p>
        </div>
        <div className="stat-box">
          <h2>4.9⭐</h2>
          <p>Student Rating</p>
        </div>
      </section>

      {/* LANGUAGES */}
      <section className="prog-section">
        <h2>Programming Languages We Teach</h2>
        <div className="prog-grid">
          <div className="prog-card">C Programming</div>
          <div className="prog-card">C++</div>
          <div className="prog-card">Java</div>
          <div className="prog-card">Python</div>
          <div className="prog-card">JavaScript</div>
          <div className="prog-card">React JS</div>
          <div className="prog-card">Data Structures & Algorithms</div>
        </div>
      </section>

      {/* CAREER ROLES */}
      <section className="prog-dark">
        <h2>Career Opportunities</h2>
        <div className="prog-grid">
          <div className="prog-card">Software Developer</div>
          <div className="prog-card">Frontend Developer</div>
          <div className="prog-card">Backend Developer</div>
          <div className="prog-card">Full Stack Developer</div>
          <div className="prog-card">App Developer</div>
          <div className="prog-card">Data Analyst</div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="prog-section">
        <h2>Why Choose Shiriji Info Tech?</h2>
        <div className="prog-grid">
          <div className="prog-card">✔ Experienced Trainers</div>
          <div className="prog-card">✔ Small Batch Size</div>
          <div className="prog-card">✔ Live + Recorded Classes</div>
          <div className="prog-card">✔ Resume & Interview Prep</div>
          <div className="prog-card">✔ Real Projects</div>
          <div className="prog-card">✔ Placement Guidance</div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="prog-dark">
        <h2>What Our Students Say</h2>
        <div className="prog-grid">
          <div className="prog-card">
            ⭐⭐⭐⭐⭐ <br />
            "Best institute for programming. Got placed after DSA course!"
            <br /> – Ankit Sharma
          </div>
          <div className="prog-card">
            ⭐⭐⭐⭐⭐ <br />
            "Live projects gave me real confidence."
            <br /> – Priya Verma
          </div>
          <div className="prog-card">
            ⭐⭐⭐⭐⭐ <br />
            "Concepts are explained very clearly."
            <br /> – Rahul Meena
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="prog-section">
        <h2>Frequently Asked Questions</h2>

        <div className="faq-box">
          <h4>Do I need prior coding experience?</h4>
          <p>No, we start from basics and go to advanced level.</p>
        </div>

        <div className="faq-box">
          <h4>Is placement assistance provided?</h4>
          <p>Yes, we provide resume support & mock interviews.</p>
        </div>

        <div className="faq-box">
          <h4>Are classes live?</h4>
          <p>Yes, live interactive classes + recorded backup.</p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="prog-cta">
        <h2>Start Your Programming Journey Today 🚀</h2>
        <p>Limited Seats Available – Enroll Now!</p>

        <Link to="/free-demo" className="btn primary big">
          Book Your Free Demo Now
        </Link>
      </section>
    </>
  );
}
