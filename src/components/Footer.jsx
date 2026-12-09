import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="logo">
            <div className="logo-icon">
              <svg viewBox="0 0 24 24" fill="white" width="22" height="22">
                <path d="M12 2s-6 8-6 13a6 6 0 0 0 12 0c0-5-6-13-6-13z" />
              </svg>
            </div>
            <div className="logo-text">
              <span className="logo-name">One Drop</span>
              <span className="logo-sub">BLOOD BANK</span>
            </div>
          </Link>

          <p className="footer-about">
            Connecting donors with those in need. Every drop saves a life. Join our
            mission to ensure no patient goes without blood.
          </p>

          <p className="footer-contact">
            <span>&#9993;</span> hello@onedrop.org
          </p>
          <p className="footer-contact">
            <span>&#9873;</span> Mumbai, India
          </p>

          <div className="socials">
            <a href="#" aria-label="facebook">
              f
            </a>
            <a href="#" aria-label="twitter">
              t
            </a>
            <a href="#" aria-label="instagram">
              ig
            </a>
            <a href="#" aria-label="linkedin">
              in
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>DONORS</h4>
          <ul>
            <li>
              <Link to="/become-a-donor">Register as Donor</Link>
            </li>
            <li>
              <Link to="/why-donate#eligibility">Eligibility Checker</Link>
            </li>
            <li>
              <Link to="/community#drives">Book Camp Appointment</Link>
            </li>
            <li>
              <Link to="/certificates">My Certificates</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>RECIPIENTS</h4>
          <ul>
            <li>
              <Link to="/find">Request Blood</Link>
            </li>
            <li>
              <Link to="/why-donate">Blood Type Guide</Link>
            </li>
            <li>
              <Link to="/find">Find Nearby Banks</Link>
            </li>
            <li>
              <a href="tel:18002566366">Emergency Hotline</a>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>ABOUT</h4>
          <ul>
            <li>
              <a href="#mission">Our Mission</a>
            </li>
            <li>
              <a href="#team">Medical Team</a>
            </li>
            <li>
              <a href="#contact">Contact Us</a>
            </li>
            <li>
              <a href="#press">Press &amp; Media</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 One Drop Blood Bank. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
