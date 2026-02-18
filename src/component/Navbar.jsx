import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav-strip ${scrolled ? "elevate" : ""}`}>
      <div className="nav-row">
        <Link to="/" className="brand" aria-label="Home">
          <img src="/images/logo.png" alt="logo" className="brand-logo" />
          <div className="brand-text">
            <span className="title">Shiriji Info Tech</span>
            <span className="tag">BTech • MTech • Placement</span>
          </div>
        </Link>

        <nav className={`nav-center ${open ? "open" : ""}`} aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>Home</NavLink>


          <NavLink to="/programming" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>Programming</NavLink>
          <NavLink to="/placements" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>Placement Prep</NavLink>
          <NavLink to="/free-demo" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>Free Demo</NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}>Contact</NavLink>
        </nav>

        <div className="nav-actions">
          <Link to="/free-demo" className="btn-cta">Book Demo</Link>

          <button
            className={`hamburger ${open ? "open" : ""}`}
            onClick={() => setOpen((s) => !s)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile slide menu */}
      <div className={`mobile-panel ${open ? "open" : ""}`} role="dialog" aria-hidden={!open}>
        <div className="mobile-inner">
          <NavLink to="/" end onClick={() => setOpen(false)} className="mobile-link">Home</NavLink>
          <NavLink to="/courses" onClick={() => setOpen(false)} className="mobile-link">Courses</NavLink>
          <NavLink to="/programming" onClick={() => setOpen(false)} className="mobile-link">Programming</NavLink>
          <NavLink to="/placements" onClick={() => setOpen(false)} className="mobile-link">Placement Prep</NavLink>
          <NavLink to="/free-demo" onClick={() => setOpen(false)} className="mobile-link">Free Demo</NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)} className="mobile-link">Contact</NavLink>
          <Link to="/free-demo" className="mobile-cta" onClick={() => setOpen(false)}>Book Demo</Link>
        </div>
      </div>
    </header>
  );
}
