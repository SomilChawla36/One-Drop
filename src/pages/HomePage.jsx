import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useOneDrop } from '../context/OneDropContext';
import Footer from '../components/Footer';

export default function HomePage() {
  const { donors, requests, emergencyBroadcasts } = useOneDrop();

  useEffect(() => {
    document.title = 'One Drop - Blood Bank';
  }, []);

  const totalDonors = (24800 + donors.length).toLocaleString() + '+';
  const totalLives = (74200 + donors.length * 3).toLocaleString() + '+';
  const totalReqs =
    (18500 + requests.length + emergencyBroadcasts.length).toLocaleString() + '+';

  return (
    <div className="page-home">
      <header className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="badge-pill">
            <span className="pulse-dot"></span>
            Donation centres open now
          </div>
          <h1 className="hero-title">
            Your blood <br />
            <span className="hero-title-light">saves lives.</span>
            <br />
            <span className="hero-title-light">Give today.</span>
          </h1>
          <p className="hero-desc">
            Every 2 seconds someone needs blood. A single donation can save up to
            three lives. Join thousands of heroes who give the gift that cannot
            be bought.
          </p>
          <div className="hero-buttons">
            <Link to="/become-a-donor" className="btn-white">
              Become a Donor
              <span className="arrow-circle">&rarr;</span>
            </Link>
            <Link to="/find" className="btn-outline">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                width="18"
                height="18"
              >
                <path d="M12 2s-6 8-6 13a6 6 0 0 0 12 0c0-5-6-13-6-13z" />
              </svg>
              Find Blood
            </Link>
          </div>
        </div>

        <section className="stats-grid" aria-label="Site statistics">
          <article className="stat-card">
            <div className="stat-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                width="22"
                height="22"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <h3 className="stat-num">{totalDonors}</h3>
            <p className="stat-label">Donors Registered</p>
          </article>

          <article className="stat-card">
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="white" width="22" height="22">
                <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z" />
              </svg>
            </div>
            <h3 className="stat-num">{totalLives}</h3>
            <p className="stat-label">Lives Saved</p>
          </article>

          <article className="stat-card">
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="white" width="22" height="22">
                <path d="M12 2s-6 8-6 13a6 6 0 0 0 12 0c0-5-6-13-6-13z" />
              </svg>
            </div>
            <h3 className="stat-num">{totalReqs}</h3>
            <p className="stat-label">Blood Requests Fulfilled</p>
          </article>

          <article className="stat-card">
            <div className="stat-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                width="22"
                height="22"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h3 className="stat-num">2h ago</h3>
            <p className="stat-label">Hero&rsquo;s Save Last Donation</p>
          </article>
        </section>
      </header>

      <section className="hotline">
        <div className="hotline-inner">
          <div className="hotline-left">
            <span className="phone-icon">
              <svg viewBox="0 0 24 24" fill="white" width="16" height="16">
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .58 3.6 1 1 0 0 1-.24 1z" />
              </svg>
            </span>
            <strong>Emergency Blood Hotline</strong>
            <span className="hotline-num">1800-BLOOD-NOW</span>
          </div>
          <div className="hotline-right">
            Available 24/7 for urgent blood requests
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
