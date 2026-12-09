import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useOneDrop } from '../context/OneDropContext';

export default function Navbar() {
  const { currentUser, logout } = useOneDrop();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="nav-container">
        <Link to="/" className="logo" onClick={closeMenu}>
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

        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
          <li>
            <NavLink to="/" end onClick={closeMenu}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/why-donate" onClick={closeMenu}>
              Why Donate
            </NavLink>
          </li>
          <li>
            <NavLink to="/find" onClick={closeMenu}>
              Find Blood
            </NavLink>
          </li>
          <li>
            <NavLink to="/become-a-donor" onClick={closeMenu}>
              Become a Donor
            </NavLink>
          </li>
          <li>
            <NavLink to="/certificates" onClick={closeMenu}>
              Certificates
            </NavLink>
          </li>
          <li>
            <NavLink to="/community" onClick={closeMenu}>
              Community
            </NavLink>
          </li>

          {!currentUser ? (
            <>
              <li>
                <NavLink to="/login" onClick={closeMenu}>
                  Sign In
                </NavLink>
              </li>
              <li>
                <NavLink to="/signup" onClick={closeMenu}>
                  Sign Up
                </NavLink>
              </li>
            </>
          ) : (
            <li className="nav-user-item">
              <div className="nav-user-badge" title={currentUser.email}>
                <span className="nav-user-avatar">
                  {(currentUser.firstName || 'U')[0].toUpperCase()}
                </span>
                <span>Hi, {currentUser.firstName || 'Hero'}</span>
              </div>
              <button
                className="btn-nav-logout"
                id="od-btn-logout"
                type="button"
                onClick={() => {
                  closeMenu();
                  logout();
                }}
              >
                Sign Out
              </button>
            </li>
          )}
        </ul>

        <div className="nav-right">
          <Link to="/find" className="btn-request" onClick={closeMenu}>
            Request Blood
          </Link>
          <button
            className="hamburger"
            id="hamburger"
            aria-label="menu"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
