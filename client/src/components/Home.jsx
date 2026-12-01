import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">

      <nav className="navbar">
        <div className="logo">
          Complaint<span>Portal</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>

          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div>
      </nav>

      <section className="hero-section" id="home">

        <div className="hero-content">

          <p className="welcome-text">
            Welcome to Complaint Registration
          </p>

          <h1>
            Your Voice Matters.
            <br />
            <span>We Are Here to Help.</span>
          </h1>

          <p className="hero-description">
            Register your complaints quickly, securely, and easily.
            Track complaint progress and receive regular updates until
            your issue is resolved.
          </p>

          <div className="hero-buttons">

            <button
              className="register-btn"
              onClick={() => navigate("/register-complaint")}
            >
              Register Complaint
            </button>

            <button
              className="track-btn"
              onClick={() => navigate("/track-complaint")}
            >
              Track Complaint
            </button>

          </div>

        </div>

        <div className="hero-card">

          <div className="card-icon">
            📝
          </div>

          <h2>Raise Your Complaint</h2>

          <p>
            Submit your issue and receive a unique complaint ID
            to track its status.
          </p>

          <div className="complaint-status">

            <div>
              <h3>500+</h3>
              <p>Complaints</p>
            </div>

            <div>
              <h3>450+</h3>
              <p>Resolved</p>
            </div>

            <div>
              <h3>24/7</h3>
              <p>Support</p>
            </div>

          </div>

        </div>

      </section>

      <section className="features-section" id="features">

        <div className="section-heading">

          <p>OUR SERVICES</p>

          <h2>Simple Complaint Management</h2>

          <span>
            Submit and manage your complaints using our secure platform.
          </span>

        </div>

        <div className="feature-container">

          <div className="feature-card">

            <div className="feature-icon">
              📋
            </div>

            <h3>Register Complaint</h3>

            <p>
              Submit complaints by providing your issue details,
              complaint category, and supporting documents.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              🔍
            </div>

            <h3>Track Status</h3>

            <p>
              Track complaint progress using your unique complaint
              registration ID.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              🔔
            </div>

            <h3>Receive Updates</h3>

            <p>
              Receive notifications whenever your complaint status
              is updated.
            </p>

          </div>

        </div>

      </section>

      <section className="about-section" id="about">

        <h2>Why Choose Our Complaint Portal?</h2>

        <p>
          Our complaint registration system provides an easy,
          transparent, and secure method for users to report issues
          and communicate with responsible authorities.
        </p>

      </section>

      <footer id="contact">

        <div>

          <h2>
            Complaint<span>Portal</span>
          </h2>

          <p>
            Making complaint registration simple and transparent.
          </p>

        </div>

        <div>

          <h3>Contact</h3>

          <p>Email: support@complaintportal.com</p>

          <p>Phone: +91 98765 43210</p>

        </div>

        <p className="copyright">

          © 2026 Complaint Portal. All Rights Reserved.

        </p>

      </footer>

    </div>
  );
}

export default Home;