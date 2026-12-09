import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useOneDrop } from '../context/OneDropContext';
import '../styles/community.css';

const STATIC_STORIES = [
  {
    id: 'static_1',
    initials: 'AK',
    name: 'Aryan Kapoor',
    city: 'Chandigarh',
    quote:
      "My first donation was out of nerves. Ten donations later, it's just part of who I am now.",
    badge: '10-Time Donor',
  },
  {
    id: 'static_2',
    initials: 'PS',
    name: 'Priya Sharma',
    city: 'Rajpura',
    quote:
      "A cousin needed blood during surgery. I couldn't help then — now I make sure I always can.",
    badge: 'First-Time Hero',
  },
  {
    id: 'static_3',
    initials: 'RM',
    name: 'Rohan Mehta',
    city: 'Patiala',
    quote:
      "I run drives on campus now. Watching first-timers get their certificate never gets old.",
    badge: 'Drive Organizer',
  },
];

const UPCOMING_DRIVES = [
  {
    key: 'drive_0',
    day: '24',
    mon: 'AUG',
    title: 'Chitkara University Blood Camp',
    location: 'Rajpura, Punjab',
    time: '9:00 AM – 3:00 PM',
    slots: '32 slots left',
  },
  {
    key: 'drive_1',
    day: '02',
    mon: 'SEP',
    title: 'City Hospital Community Drive',
    location: 'Patiala, Punjab',
    time: '10:00 AM – 4:00 PM',
    slots: '18 slots left',
  },
  {
    key: 'drive_2',
    day: '14',
    mon: 'SEP',
    title: 'Sector 22 Community Hall Drive',
    location: 'Chandigarh',
    time: '9:30 AM – 2:00 PM',
    slots: '45 slots left',
  },
];

function getInitials(name) {
  if (!name) return 'OD';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function BadgeIcon({ badge }) {
  if (
    badge === '10-Time Donor' ||
    badge === '5-Time Donor' ||
    badge === 'Life Saver'
  ) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="8" r="6" />
        <path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5" />
      </svg>
    );
  }
  if (badge === 'Drive Organizer') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M19 8v6M22 11h-6" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2C9 6 5 10.5 5 14.5A7 7 0 0 0 19 14.5C19 10.5 15 6 12 2Z" />
    </svg>
  );
}

function DriveRsvpModal({ drive, defaultName, defaultPhone, onConfirm }) {
  const [name, setName] = useState(defaultName);
  const [phone, setPhone] = useState(defaultPhone);
  const { showToast } = useOneDrop();

  const handleSubmit = () => {
    if (!name.trim()) {
      showToast('Please enter your name.', 'error');
      return;
    }
    onConfirm(name.trim(), phone.trim());
  };

  return (
    <div style={{ fontSize: '.95rem', color: '#374151', lineHeight: 1.7 }}>
      <p style={{ marginBottom: '14px' }}>
        Join fellow donors at <strong>{drive.title}</strong>.
      </p>
      <div className="story-form-group">
        <label className="story-form-label">Your Name</label>
        <input
          type="text"
          id="drive-rsvp-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name"
          className="story-form-input"
        />
      </div>
      <div className="story-form-group" style={{ marginBottom: '20px' }}>
        <label className="story-form-label">Phone Number</label>
        <input
          type="tel"
          id="drive-rsvp-phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone Number"
          className="story-form-input"
        />
      </div>
      <button
        type="button"
        className="btn-continue"
        id="drive-confirm-btn"
        style={{ width: '100%', justifyContent: 'center' }}
        onClick={handleSubmit}
      >
        Confirm Slot RSVP
      </button>
    </div>
  );
}

function ShareStoryModal({ defaultName, onPublish, onCancel }) {
  const { showToast } = useOneDrop();
  const [name, setName] = useState(defaultName);
  const [city, setCity] = useState('');
  const [badge, setBadge] = useState('First-Time Hero');
  const [quote, setQuote] = useState('');

  const handlePublish = () => {
    if (!name.trim()) {
      showToast('Please enter your name.', 'error');
      return;
    }
    if (!quote.trim()) {
      showToast('Please write a short quote or story to share.', 'error');
      return;
    }
    onPublish({
      id: 'story_' + Date.now(),
      name: name.trim(),
      city: city.trim() || 'Community Member',
      badge,
      quote: quote.trim(),
      initials: getInitials(name.trim()),
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div style={{ fontSize: '.95rem', color: '#374151' }}>
      <p
        style={{
          marginBottom: '16px',
          color: '#6b7280',
          fontSize: '0.88rem',
          lineHeight: 1.5,
        }}
      >
        Inspire someone to take the leap and donate blood. Tell your community
        why you donate.
      </p>

      <div className="story-form-group">
        <label className="story-form-label">
          Your Name <span style={{ color: '#dc2626' }}>*</span>
        </label>
        <input
          type="text"
          id="story-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Aryan Kapoor"
          className="story-form-input"
          required
        />
      </div>

      <div className="story-form-group">
        <label className="story-form-label">City / Location</label>
        <input
          type="text"
          id="story-city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="e.g. Chandigarh, Punjab"
          className="story-form-input"
        />
      </div>

      <div className="story-form-group">
        <label className="story-form-label">Donor Badge / Milestone</label>
        <select
          id="story-badge"
          className="story-form-select"
          value={badge}
          onChange={(e) => setBadge(e.target.value)}
        >
          <option value="First-Time Hero">First-Time Hero</option>
          <option value="Regular Donor">Regular Donor</option>
          <option value="5-Time Donor">5-Time Donor</option>
          <option value="10-Time Donor">10-Time Donor</option>
          <option value="Drive Organizer">Drive Organizer</option>
          <option value="Life Saver">Life Saver</option>
        </select>
      </div>

      <div className="story-form-group" style={{ marginBottom: '20px' }}>
        <label className="story-form-label">
          Your Story / Quote <span style={{ color: '#dc2626' }}>*</span>
        </label>
        <textarea
          id="story-quote"
          rows="4"
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          placeholder="What motivated you to donate? How did you feel knowing your blood saved someone's life?"
          className="story-form-textarea"
          required
        ></textarea>
      </div>

      <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
        <button
          type="button"
          className="btn btn-ghost"
          id="story-cancel-btn"
          style={{ padding: '10px 20px', fontSize: '0.9rem' }}
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="button"
          className="btn-continue"
          id="submit-story-btn"
          onClick={handlePublish}
        >
          Publish to Community Wall
        </button>
      </div>
    </div>
  );
}

export default function CommunityPage() {
  const {
    currentUser,
    driveBookings,
    bookDrive,
    communityStories,
    addCommunityStory,
    showToast,
    openModal,
    closeModal,
  } = useOneDrop();

  useEffect(() => {
    document.title = 'Community | One Drop Blood Bank';
  }, []);

  const handleOpenStoryModal = () => {
    const defaultName = currentUser
      ? `${currentUser.firstName || ''} ${currentUser.lastName || ''}`.trim()
      : '';

    openModal(
      'Share Your Story',
      <ShareStoryModal
        defaultName={defaultName}
        onCancel={closeModal}
        onPublish={(story) => {
          addCommunityStory({ ...story, isNew: true });
          closeModal();
        }}
      />
    );
  };

  const handleDriveClick = (drive) => {
    if (driveBookings[drive.key]) {
      showToast(`You have already registered for: ${drive.title}`, 'info');
      return;
    }

    const defaultName = currentUser
      ? `${currentUser.firstName || ''} ${currentUser.lastName || ''}`.trim()
      : '';
    const defaultPhone = currentUser?.phone || '';

    openModal(
      `Register for ${drive.title}`,
      <DriveRsvpModal
        drive={drive}
        defaultName={defaultName}
        defaultPhone={defaultPhone}
        onConfirm={(name) => {
          bookDrive(
            drive.key,
            { name, time: new Date().toISOString() },
            drive.title
          );
          closeModal();
        }}
      />
    );
  };

  const allStories = [...communityStories, ...STATIC_STORIES];

  return (
    <div className="page-community">
      <header className="hero">
        <div className="eyebrow">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
            <circle cx="10" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          OUR COMMUNITY
        </div>
        <h1>
          Every donor has a <span className="accent">story worth telling</span>
        </h1>
        <p>
          Meet the people who show up, again and again, so strangers get another
          chance. Join a community of donors, volunteers, and drive organizers
          making it happen.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-primary"
            id="hero-share-story-btn"
            onClick={handleOpenStoryModal}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            Share Your Story
          </button>
          <a href="#drives" className="btn btn-ghost">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            See Upcoming Drives
          </a>
        </div>
        <div className="wrap">
          <div className="stat-strip">
            <div className="stat">
              <div className="stat-num">18,240</div>
              <div className="stat-label">Lives Impacted</div>
            </div>
            <div className="stat">
              <div className="stat-num">6,512</div>
              <div className="stat-label">Active Donors</div>
            </div>
            <div className="stat">
              <div className="stat-num">312</div>
              <div className="stat-label">Drives Hosted</div>
            </div>
            <div className="stat">
              <div className="stat-num">41</div>
              <div className="stat-label">Cities Reached</div>
            </div>
          </div>
        </div>
      </header>

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m12 21-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.18L12 21Z" />
              </svg>
              COMMUNITY WALL
            </div>
            <h2>Voices from our donors</h2>
            <p>
              Real people, real reasons. Here&apos;s what keeps them coming back
              to the chair.
            </p>
            <div style={{ marginTop: '20px' }}>
              <button
                type="button"
                className="btn btn-primary"
                id="open-story-modal-btn"
                onClick={handleOpenStoryModal}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
                Share Your Donor Story
              </button>
            </div>
          </div>

          <div className="donor-grid">
            {allStories.map((s) => (
              <div
                key={s.id}
                className={`donor-card${s.isNew ? ' newly-added' : ''}`}
              >
                <div className="donor-top">
                  <div className="donor-avatar">{s.initials || 'OD'}</div>
                  <div>
                    <div className="donor-name">{s.name}</div>
                    <div className="donor-city">
                      {s.city || 'Community Member'}
                    </div>
                  </div>
                </div>
                <p className="donor-quote">&quot;{s.quote}&quot;</p>
                <span className="donor-badge">
                  <BadgeIcon badge={s.badge} />
                  {s.badge || 'Donor'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="drives">
        <div className="wrap">
          <div className="section-head">
            <div className="eyebrow">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              UPCOMING DRIVES
            </div>
            <h2>Find a drive near you</h2>
            <p>Walk in, donate, and get your certificate the same day.</p>
          </div>

          <div className="drive-list">
            {UPCOMING_DRIVES.map((drive) => {
              const isBooked = Boolean(driveBookings[drive.key]);
              return (
                <div
                  key={drive.key}
                  className="drive-row"
                  style={{ cursor: 'pointer' }}
                  title="Click to RSVP / Book a slot"
                  onClick={() => handleDriveClick(drive)}
                >
                  <div className="drive-date">
                    <div className="day">{drive.day}</div>
                    <div className="mon">{drive.mon}</div>
                  </div>
                  <div className="drive-info">
                    <h3>{drive.title}</h3>
                    <div className="drive-meta">
                      <span>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>{' '}
                        {drive.location}
                      </span>
                      <span>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path d="M12 6v6l4 2" />
                        </svg>{' '}
                        {drive.time}
                      </span>
                    </div>
                  </div>
                  <div
                    className="drive-slots"
                    style={
                      isBooked ? { color: '#10b981', fontWeight: 700 } : undefined
                    }
                  >
                    {isBooked ? 'Booked ✓' : drive.slots}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="cta-band">
          <h2>Your first donation could be someone&apos;s second chance</h2>
          <p>
            It takes 15 minutes and one decision. Join thousands of donors
            already making it a habit.
          </p>
          <Link to="/become-a-donor" className="btn btn-ghost">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
              <circle cx="10" cy="7" r="4" />
              <path d="M19 8v6M22 11h-6" />
            </svg>
            Register as a Donor
          </Link>
        </div>
      </div>

      <footer>© 2026 LifeDrop Community. Every drop counts.</footer>
    </div>
  );
}
