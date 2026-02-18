import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaStar, FaStarHalfAlt, FaRegStar, FaClock, FaProjectDiagram } from "react-icons/fa";
import "./Navbar.css";
import "./Home.css";
//import "./Courses.css"; // CSS for cards

export default function Home() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* ================= HOME CONTENT ================= */}
      <main className="home-page">
        <div className="video-wrap">
          <video className="bg-video" autoPlay muted loop playsInline>
            <source src="/videos/bg-video.mp4" type="video/mp4" />
          </video>
          <div className="video-overlay" />
        </div>

        <section className="hero-content">
          <div className="hero-inner">
            <h1>Learn Programming. Build Your Future.</h1>
            <p>
              Live classes, placement projects, mentorship for BTech / MTech students.
            </p>

            <div className="hero-cta">
              <Link className="btn primary" to="/free-demo">
                Book Free Demo
              </Link>
              <Link className="btn ghost" to="/courses">
                Explore Courses
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ================= COURSES SECTION ================= */}
      <section className="courses-section">
        <div className="courses-inner">
          <div className="courses-header">
            <h2>Our Premium Courses</h2>
            <p>Industry-focused programs with live classes & real projects</p>
          </div>

          <div className="cards-grid">
            {/* Card 1 */}
            <div className="course-card">
           <div className="card-top fullstack-img">
  <img src="/images/img1.jpg" alt="Full Stack" />
  <span className="badge">Beginner</span>
</div>

              <div className="card-body">
                <h3 className="card-title">Full Stack Web Development</h3>
                <p className="card-sub">HTML, CSS, JavaScript, React, Node.js, MongoDB</p>
                <div className="card-rating">
                  <FaStar /> <FaStar /> <FaStar /> <FaStarHalfAlt /> <FaRegStar />
                  <span>(4.5)</span>
                </div>
                <div className="card-meta">
                  <span><FaClock /> 4 Months</span>
                  <span className="dot"></span>
                  <span><FaProjectDiagram /> 10 Projects</span>
                </div>
                <div className="card-actions">
                  <Link to="/courses/web" className="btn-outline">View Details</Link>
                  <Link to="/free-demo" className="btn-primary">Free Demo</Link>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="course-card">
              <div className="card-top">
                <img src="/images/img2.jpg" alt="DSA" />
                <span className="badge">Career</span>
              </div>
              <div className="card-body">
                <h3 className="card-title">Data Structures & Algorithms</h3>
                <p className="card-sub">DSA in Java / C++ with interview prep</p>
                <div className="card-rating">
                  <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStar />
                  <span>(4.0)</span>
                </div>
                <div className="card-meta">
                  <span><FaClock /> 3 Months</span>
                  <span className="dot"></span>
                  <span><FaProjectDiagram /> 8 Projects</span>
                </div>
                <div className="card-actions">
                  <Link to="/courses/ds" className="btn-outline">View Details</Link>
                  <Link to="/free-demo" className="btn-primary">Free Demo</Link>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="course-card">
              <div className="card-top">
                <img src="/images/img3.jpg" alt="Backend Development" />
                <span className="badge">Advanced</span>
              </div>
              <div className="card-body">
                <h3 className="card-title">Backend Development</h3>
                <p className="card-sub">Node.js, Express, MongoDB, REST APIs</p>
                <div className="card-rating">
                  <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStarHalfAlt />
                  <span>(4.5)</span>
                </div>
                <div className="card-meta">
                  <span><FaClock /> 3 Months</span>
                  <span className="dot"></span>
                  <span><FaProjectDiagram /> 7 Projects</span>
                </div>
                <div className="card-actions">
                  <Link to="/courses/backend" className="btn-outline">View Details</Link>
                  <Link to="/free-demo" className="btn-primary">Free Demo</Link>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="course-card">
              <div className="card-top">
                <img src="/images/img5.jpg" alt="React Frontend Mastery" />
                <span className="badge">New</span>
              </div>
              <div className="card-body">
                <h3 className="card-title">React & Frontend Mastery</h3>
                <p className="card-sub">React, Hooks, Redux, Real-world UI projects</p>
                <div className="card-rating">
                  <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStar />
                  <span>(4.0)</span>
                </div>
                <div className="card-meta">
                  <span><FaClock /> 2.5 Months</span>
                  <span className="dot"></span>
                  <span><FaProjectDiagram /> 6 Projects</span>
                </div>
                <div className="card-actions">
                  <Link to="/courses/react" className="btn-outline">View Details</Link>
                  <Link to="/free-demo" className="btn-primary">Free Demo</Link>
                </div>
              </div>
            </div>
{/* Card 6 */}
<div className="course-card">
  <div className="card-top">
    <img src="/images/img4.jpg" alt="Java Programming" />
    <span className="badge">Career</span>
  </div>
  <div className="card-body">
    <h3 className="card-title">Java Programming & OOP</h3>
    <p className="card-sub">Core Java, OOP, JDBC, Spring Boot Basics</p>
    <div className="card-rating">
      <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStar />
      <span>(4.3)</span>
    </div>
    <div className="card-meta">
      <span><FaClock /> 3.5 Months</span>
      <span className="dot"></span>
      <span><FaProjectDiagram /> 8 Projects</span>
    </div>
    <div className="card-actions">
      <Link to="/courses/java" className="btn-outline">View Details</Link>
      <Link to="/free-demo" className="btn-primary">Free Demo</Link>
    </div>
  </div>
</div>
{/* Card 6 */}
<div className="course-card">
  <div className="card-top">
 <img src="images/img6.jpg" class="python-img" alt="Python"/>


    <span className="badge">Popular</span>
  </div>
  <div className="card-body">
    <h3 className="card-title">Python Programming Mastery</h3>
    <p className="card-sub">Core Python, OOP, Django, Projects & Automation</p>
    <div className="card-rating">
      <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStarHalfAlt />
      <span>(4.6)</span>
    </div>
    <div className="card-meta">
      <span><FaClock /> 3 Months</span>
      <span className="dot"></span>
      <span><FaProjectDiagram /> 9 Projects</span>
    </div>
    <div className="card-actions">
      <Link to="/courses/python" className="btn-outline">View Details</Link>
      <Link to="/free-demo" className="btn-primary">Free Demo</Link>
    </div>
  </div>
</div>

          </div>
        </div>
      </section>
      <section className="path-section">
  <h2 className="path-title">Choose Your Path 🚀</h2>

  <div className="path-grid">

    <Link to="/btech-program" className="path-card">
      <h3>🎓 BTech Students</h3>
      <p>
        Placement focused roadmap, internship projects and interview preparation.
      </p>
    </Link>

    <Link to="/beginner-program" className="path-card">
      <h3>🟢 Beginners</h3>
      <p>
        Start from zero. Step-by-step learning with full doubt support.
      </p>
    </Link>

    <Link to="/professional-program" className="path-card">
      <h3>💼 Working Professionals</h3>
      <p>
        Weekend batches, career switch roadmap and real industry projects.
      </p>
    </Link>

  </div>
</section>

    </>
  );
}
