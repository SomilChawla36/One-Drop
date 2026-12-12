import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useOneDrop } from '../context/OneDropContext';
import '../styles/find.css';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const FILTER_OPTIONS = [
  'All Sources',
  'Blood Banks',
  'Hospitals',
  'Available Now',
];

const BLOOD_SOURCES = [
  {
    id: 'src_1',
    name: 'CityCare Blood Bank',
    badge: '✓ Verified Bank',
    type: 'bank',
    distanceKm: 2.1,
    eta: 'Approx. 8 mins',
    hours: 'Open 24/7',
    verifiedMinutesAgo: 6,
    verifiedAgo: 'Verified 6 minutes ago',
    callLabel: '📞 Call Bank',
    phone: '+91 (022) 2899-4400',
    address: '14 Health Plaza, Sector 4, Central City',
    units: [
      { group: 'O+', count: 31 },
      { group: 'A+', count: 24 },
      { group: 'B+', count: 12 },
      { group: 'AB+', count: 5 },
    ],
  },
  {
    id: 'src_2',
    name: 'Apollo Lifeline Blood Center',
    badge: '✓ Verified Bank',
    type: 'bank',
    distanceKm: 3.2,
    eta: 'Approx. 11 mins',
    hours: 'Open 24/7',
    verifiedMinutesAgo: 4,
    verifiedAgo: 'Verified 4 minutes ago',
    callLabel: '📞 Call Bank',
    phone: '+91 (022) 2899-5120',
    address: '88 Park Avenue, Medical District',
    units: [
      { group: 'A+', count: 18 },
      { group: 'B+', count: 9 },
      { group: 'O-', count: 5 },
      { group: 'AB-', count: 2 },
    ],
  },
  {
    id: 'src_3',
    name: 'Metro Red Cross Center',
    badge: '✓ Verified Bank',
    type: 'bank',
    distanceKm: 4.5,
    eta: 'Approx. 14 mins',
    hours: 'Open Now',
    verifiedMinutesAgo: 12,
    verifiedAgo: 'Verified 12 minutes ago',
    callLabel: '📞 Call Bank',
    phone: '+91 (022) 2411-7890',
    address: '205 Red Cross Marg, Civic Square',
    units: [
      { group: 'O+', count: 14 },
      { group: 'O-', count: 2 },
      { group: 'A-', count: 4 },
      { group: 'B-', count: 3 },
    ],
  },
  {
    id: 'src_4',
    name: 'Mercy General Hospital',
    badge: '✓ Hospital Stock',
    type: 'hospital',
    distanceKm: 4.9,
    eta: 'Approx. 15 mins',
    hours: 'Open 24/7',
    verifiedMinutesAgo: 16,
    verifiedAgo: 'Verified 16 minutes ago',
    callLabel: '📞 Call Emergency',
    phone: '+91 (022) 2650-1122',
    address: '92 Mercy Lane, East Wing',
    units: [
      { group: 'A-', count: 6 },
      { group: 'B+', count: 11 },
      { group: 'O+', count: 7 },
      { group: 'AB+', count: 3 },
    ],
  },
  {
    id: 'src_5',
    name: 'St. Jude Memorial Hospital',
    badge: '✓ Hospital Stock',
    type: 'hospital',
    distanceKm: 5.8,
    eta: 'Approx. 18 mins',
    hours: 'Open 24/7',
    verifiedMinutesAgo: 20,
    verifiedAgo: 'Verified 20 minutes ago',
    callLabel: '📞 Call Emergency',
    phone: '+91 (022) 2774-9000',
    address: '410 St. Jude Road, North Block',
    units: [
      { group: 'O+', count: 8 },
      { group: 'B+', count: 19 },
      { group: 'A+', count: 10 },
    ],
  },
  {
    id: 'src_6',
    name: 'LifeStream Regional Blood Bank',
    badge: '✓ Verified Bank',
    type: 'bank',
    distanceKm: 7.4,
    eta: 'Approx. 21 mins',
    hours: 'Open 24/7',
    verifiedMinutesAgo: 9,
    verifiedAgo: 'Verified 9 minutes ago',
    callLabel: '📞 Call Bank',
    phone: '+91 (022) 2540-3388',
    address: '19 LifeStream Tower, Link Road',
    units: [
      { group: 'O+', count: 22 },
      { group: 'O-', count: 6 },
      { group: 'B-', count: 4 },
      { group: 'AB-', count: 3 },
    ],
  },
  {
    id: 'src_7',
    name: 'Sunrise Medical Institute',
    badge: '✓ Hospital Stock',
    type: 'hospital',
    distanceKm: 8.9,
    eta: 'Approx. 25 mins',
    hours: 'Open Now',
    verifiedMinutesAgo: 18,
    verifiedAgo: 'Verified 18 minutes ago',
    callLabel: '📞 Call Emergency',
    phone: '+91 (022) 2388-6060',
    address: '302 Sunrise Boulevard, West End',
    units: [
      { group: 'A+', count: 15 },
      { group: 'A-', count: 5 },
      { group: 'AB+', count: 8 },
      { group: 'B+', count: 6 },
    ],
  },
  {
    id: 'src_8',
    name: 'National Plasma & Blood Hub',
    badge: '✓ Verified Bank',
    type: 'bank',
    distanceKm: 12.6,
    eta: 'Approx. 30 mins',
    hours: 'Open 24/7',
    verifiedMinutesAgo: 5,
    verifiedAgo: 'Verified 5 minutes ago',
    callLabel: '📞 Call Bank',
    phone: '+91 (022) 2901-7700',
    address: '77 National Complex, Ring Road',
    units: [
      { group: 'O+', count: 40 },
      { group: 'A+', count: 28 },
      { group: 'B+', count: 21 },
      { group: 'O-', count: 9 },
      { group: 'AB-', count: 4 },
    ],
  },
  {
    id: 'src_9',
    name: 'Green Valley Trauma Center',
    badge: '✓ Hospital Stock',
    type: 'hospital',
    distanceKm: 16.2,
    eta: 'Approx. 36 mins',
    hours: 'Open 24/7',
    verifiedMinutesAgo: 14,
    verifiedAgo: 'Verified 14 minutes ago',
    callLabel: '📞 Call Emergency',
    phone: '+91 (022) 2445-8181',
    address: '55 Green Valley Highway, Sector 12',
    units: [
      { group: 'B-', count: 7 },
      { group: 'O-', count: 4 },
      { group: 'A+', count: 12 },
      { group: 'AB+', count: 6 },
    ],
  },
  {
    id: 'src_10',
    name: 'HopeCare Blood Bank',
    badge: '✓ Verified Bank',
    type: 'bank',
    distanceKm: 21.5,
    eta: 'Approx. 44 mins',
    hours: 'Open Now',
    verifiedMinutesAgo: 28,
    verifiedAgo: 'Verified 28 minutes ago',
    callLabel: '📞 Call Bank',
    phone: '+91 (022) 2612-9494',
    address: '128 Hope Avenue, South Metro',
    units: [
      { group: 'O+', count: 19 },
      { group: 'B+', count: 16 },
      { group: 'A-', count: 8 },
      { group: 'AB-', count: 5 },
    ],
  },
  {
    id: 'src_11',
    name: 'Apex Regional Transfusion Center',
    badge: '✓ Verified Bank',
    type: 'bank',
    distanceKm: 29.4,
    eta: 'Approx. 52 mins',
    hours: 'Open 24/7',
    verifiedMinutesAgo: 11,
    verifiedAgo: 'Verified 11 minutes ago',
    callLabel: '📞 Call Bank',
    phone: '+91 (022) 2800-3131',
    address: '401 Apex Bio Park, Phase 2',
    units: [
      { group: 'O+', count: 35 },
      { group: 'A+', count: 29 },
      { group: 'B+', count: 24 },
      { group: 'O-', count: 11 },
      { group: 'B-', count: 6 },
    ],
  },
  {
    id: 'src_12',
    name: "St. Mary's Multi-Specialty Hospital",
    badge: '✓ Hospital Stock',
    type: 'hospital',
    distanceKm: 34.8,
    eta: 'Approx. 58 mins',
    hours: 'Open 24/7',
    verifiedMinutesAgo: 22,
    verifiedAgo: 'Verified 22 minutes ago',
    callLabel: '📞 Call Emergency',
    phone: '+91 (022) 2555-7272',
    address: "18 St. Mary's Cross, Lakeview",
    units: [
      { group: 'AB+', count: 12 },
      { group: 'AB-', count: 6 },
      { group: 'A-', count: 9 },
      { group: 'O+', count: 15 },
    ],
  },
  {
    id: 'src_13',
    name: 'Central District Blood Depot',
    badge: '✓ Verified Bank',
    type: 'bank',
    distanceKm: 42.0,
    eta: 'Approx. 65 mins',
    hours: 'Open Now',
    verifiedMinutesAgo: 35,
    verifiedAgo: 'Verified 35 minutes ago',
    callLabel: '📞 Call Bank',
    phone: '+91 (022) 2710-4545',
    address: '9 District Hospital Campus, Outer Ring',
    units: [
      { group: 'O+', count: 27 },
      { group: 'B+', count: 18 },
      { group: 'B-', count: 8 },
      { group: 'A+', count: 14 },
    ],
  },
  {
    id: 'src_14',
    name: 'MedCore Emergency Blood Bank',
    badge: '✓ Verified Bank',
    type: 'bank',
    distanceKm: 47.5,
    eta: 'Approx. 72 mins',
    hours: 'Open 24/7',
    verifiedMinutesAgo: 7,
    verifiedAgo: 'Verified 7 minutes ago',
    callLabel: '📞 Call Bank',
    phone: '+91 (022) 2990-1010',
    address: '62 MedCore Industrial Estate, Highway 9',
    units: [
      { group: 'O-', count: 12 },
      { group: 'A-', count: 11 },
      { group: 'B-', count: 9 },
      { group: 'AB-', count: 7 },
      { group: 'O+', count: 25 },
    ],
  },
];

const AVAILABILITY_CARDS = [
  { group: 'O+', units: '42 Units', status: 'Good Availability', cls: 'status-good' },
  { group: 'O-', units: '3 Units', status: 'Critical Shortage', cls: 'status-critical' },
  { group: 'A+', units: '28 Units', status: 'Good Availability', cls: 'status-good' },
  { group: 'A-', units: '7 Units', status: 'Low Availability', cls: 'status-low' },
  { group: 'B+', units: '31 Units', status: 'Good Availability', cls: 'status-good' },
  { group: 'B-', units: '6 Units', status: 'Low Availability', cls: 'status-low' },
];

export default function FindBloodPage() {
  const {
    donors,
    requests,
    sendDonorRequest,
    addEmergencyBroadcast,
    showToast,
    openModal,
  } = useOneDrop();

  const [selectedGroup, setSelectedGroup] = useState('O+');
  const [location, setLocation] = useState('Central City');
  const [radius, setRadius] = useState('10 km');
  const [unitsRequired, setUnitsRequired] = useState(2);
  const [urgency, setUrgency] = useState('Emergency');
  const [selectedFilter, setSelectedFilter] = useState('All Sources');
  const [sortBy, setSortBy] = useState('Nearest Distance');
  const resultsRef = useRef(null);

  // Emergency form state
  const [emgGroup, setEmgGroup] = useState('Select Group');
  const [emgUnits, setEmgUnits] = useState('');
  const [emgHospital, setEmgHospital] = useState('');
  const [emgPhone, setEmgPhone] = useState('');
  const [emgRequiredBy, setEmgRequiredBy] = useState('Immediately (Emergency)');
  const [emgBroadcastMsg, setEmgBroadcastMsg] = useState(null);

  useEffect(() => {
    document.title = 'Find Blood Near You | One Drop';
  }, []);

  const maxRadiusKm = parseInt(radius, 10) || 10;
  const requiredUnits = Math.max(1, parseInt(unitsRequired, 10) || 1);

  const filteredSources = BLOOD_SOURCES.filter((src) => {
    if (src.distanceKm > maxRadiusKm) return false;
    const matchingUnit = src.units.find((u) => u.group === selectedGroup);
    if (!matchingUnit || matchingUnit.count < requiredUnits) return false;

    if (selectedFilter === 'Blood Banks' && src.type !== 'bank') return false;
    if (selectedFilter === 'Hospitals' && src.type !== 'hospital') return false;
    if (
      selectedFilter === 'Available Now' &&
      !src.hours.toLowerCase().includes('open')
    ) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    if (sortBy === 'Nearest Distance') return a.distanceKm - b.distanceKm;
    if (sortBy === 'Highest Stock') {
      const aStock = a.units.find((u) => u.group === selectedGroup)?.count || 0;
      const bStock = b.units.find((u) => u.group === selectedGroup)?.count || 0;
      return bStock - aStock;
    }
    if (sortBy === 'Recently Updated') {
      return a.verifiedMinutesAgo - b.verifiedMinutesAgo;
    }
    return 0;
  });

  const handleGroupChange = (group) => {
    setSelectedGroup(group);
    showToast(`Filtered for blood group: ${group}`, 'info', 2000);
  };

  const handleSearch = () => {
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (filteredSources.length === 0) {
      showToast(
        `NOT FOUND: No sources within ${radius} with ${requiredUnits}+ units of ${selectedGroup}.`,
        'error'
      );
    } else {
      showToast(
        `Found ${filteredSources.length} source${filteredSources.length > 1 ? 's' : ''} within ${radius} for ${selectedGroup} (${requiredUnits}+ units).`,
        'info'
      );
    }
  };

  const matchedDonors = donors.filter((d) => {
    if (selectedGroup === 'O+')
      return d.bloodGroup === 'O+' || d.bloodGroup === 'O-';
    if (selectedGroup === 'A+')
      return ['A+', 'A-', 'O+', 'O-'].includes(d.bloodGroup);
    if (selectedGroup === 'B+')
      return ['B+', 'B-', 'O+', 'O-'].includes(d.bloodGroup);
    if (selectedGroup === 'AB+') return true;
    return d.bloodGroup === selectedGroup;
  });

  const handleViewDetails = (src) => {
    openModal(
      `Details: ${src.name}`,
      <div style={{ fontSize: '0.95rem', lineHeight: 1.7, color: '#374151' }}>
        <p>
          <strong>Facility Type:</strong>{' '}
          {src.type === 'hospital'
            ? 'Accredited Hospital Blood Stock'
            : 'Certified Regional Transfusion Bank'}
        </p>
        <p>
          <strong>Address:</strong> {src.address}
        </p>
        <p>
          <strong>Distance:</strong> {src.distanceKm} km ({src.eta})
        </p>
        <p>
          <strong>Operating Hours:</strong> {src.hours}
        </p>
        <p>
          <strong>Last Verified:</strong> {src.verifiedAgo}
        </p>
        <div
          style={{
            marginTop: '16px',
            padding: '12px',
            background: '#fef2f2',
            borderRadius: '10px',
            color: '#b91c1c',
          }}
        >
          📞 Call Desk: <strong>{src.phone}</strong>
        </div>
      </div>
    );
  };

  const handleCallBank = () => {
    openModal(
      'Emergency Contact Hotline',
      <div style={{ textAlign: 'center', padding: '10px 0' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>📞</div>
        <h4>Direct Emergency Connection</h4>
        <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '18px' }}>
          Connecting to on-duty blood bank officer...
        </p>
        <a
          href="tel:18002566366"
          className="btn-request"
          style={{
            display: 'inline-block',
            fontSize: '1.1rem',
            padding: '12px 24px',
          }}
        >
          Dial 1800-BLOOD-NOW
        </a>
      </div>
    );
  };

  const formatToE164 = (raw) => {
    const cleaned = raw.trim().replace(/[\s\-()]/g, '');
    // If 10-digit Indian mobile number without country code, default to +91
    if (/^[6-9]\d{9}$/.test(cleaned)) {
      return `+91${cleaned}`;
    }
    // If 11-digit starting with 0 followed by 10 digits, convert to +91
    if (/^0[6-9]\d{9}$/.test(cleaned)) {
      return `+91${cleaned.slice(1)}`;
    }
    // Strict E.164 check: + followed by 7 to 15 digits (first digit 1-9)
    if (/^\+[1-9]\d{6,14}$/.test(cleaned)) {
      return cleaned;
    }
    return null;
  };

  const handleEmergencyBroadcast = async () => {
    if (!emgHospital.trim() || !emgPhone.trim()) {
      showToast('Please provide hospital name and contact phone.', 'error');
      return;
    }

    const e164Phone = formatToE164(emgPhone);
    if (!e164Phone) {
      showToast('Enter a valid E.164 phone number (e.g. +919876543210).', 'error');
      return;
    }

    setEmgPhone(e164Phone);
    const units = emgUnits || 2;
    const emergency = {
      id: 'emg_' + Date.now(),
      group: emgGroup,
      units,
      hospital: emgHospital.trim(),
      phone: e164Phone,
      requiredBy: emgRequiredBy,
      timestamp: new Date().toISOString(),
    };

    try {
      const res = await fetch('/api/emergency-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          group: emgGroup,
          units,
          hospital: emgHospital.trim(),
          phone: e164Phone,
          requiredBy: emgRequiredBy,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        showToast(data.message || 'Failed to send emergency SMS.', 'error');
        return;
      }
      addEmergencyBroadcast(emergency);
      setEmgBroadcastMsg({
        units,
        group: emgGroup,
        hospital: emgHospital.trim(),
      });
    } catch (err) {
      showToast('Could not reach SMS server. Make sure server.js is running.', 'error');
    }
  };

  return (
    <div className="page-find">
      <main>
        {/* HERO SECTION */}
        <section className="hero-section">
          <div className="container">
            <span className="badge badge-emergency">Emergency Network</span>
            <h1 className="hero-title">
              Find Blood <span>Near You</span>
            </h1>
            <p className="hero-subtitle">
              Instantly locate compatible blood donors, accredited blood banks,
              and live blood units near your location.
            </p>

            <div className="search-card">
              <span className="form-group-label">
                Select Blood Group Required
              </span>

              <div className="blood-group-grid">
                {BLOOD_GROUPS.map((group) => (
                  <label key={group}>
                    <input
                      type="radio"
                      name="blood_group"
                      value={group}
                      checked={selectedGroup === group}
                      onChange={() => handleGroupChange(group)}
                    />
                    <span className="blood-chip">{group}</span>
                  </label>
                ))}
              </div>

              <div className="search-fields-grid">
                <div className="input-wrapper">
                  <label htmlFor="location">Location / City / PIN</label>
                  <input
                    type="text"
                    id="location"
                    className="form-control"
                    placeholder="e.g. Downtown or 10001"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>

                <div className="input-wrapper">
                  <label htmlFor="radius">Radius</label>
                  <select
                    id="radius"
                    className="form-control"
                    value={radius}
                    onChange={(e) => setRadius(e.target.value)}
                  >
                    <option>5 km</option>
                    <option>10 km</option>
                    <option>25 km</option>
                    <option>50 km</option>
                  </select>
                </div>

                <div className="input-wrapper">
                  <label htmlFor="units">Units Required</label>
                  <input
                    type="number"
                    id="units"
                    className="form-control"
                    value={unitsRequired}
                    min="1"
                    max="100"
                    onChange={(e) => setUnitsRequired(e.target.value)}
                  />
                </div>

                <div className="input-wrapper">
                  <label htmlFor="urgency">Urgency</label>
                  <select
                    id="urgency"
                    className="form-control"
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value)}
                  >
                    <option>Normal</option>
                    <option>Urgent</option>
                    <option>Emergency</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                className="btn-search"
                onClick={handleSearch}
              >
                🔍 Search Blood
              </button>
            </div>
          </div>
        </section>

        {/* CONTENT WRAPPER */}
        <div className="container">
          <div
            className="dynamic-results-wrapper"
            id="blood-results"
            ref={resultsRef}
            style={{ scrollMarginTop: '96px' }}
          >
            <div className="filter-bar">
              <div className="filter-group">
                <span
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: '#6B7280',
                  }}
                >
                  FILTER:
                </span>
                {FILTER_OPTIONS.map((filter) => {
                  const isActive = selectedFilter === filter;
                  return (
                    <span
                      key={filter}
                      className={`filter-chip${isActive ? ' active' : ''}`}
                      style={
                        isActive
                          ? {
                              backgroundColor: '#FEF2F2',
                              color: '#EF4444',
                              borderColor: '#FECACA',
                            }
                          : undefined
                      }
                      onClick={() => setSelectedFilter(filter)}
                    >
                      {filter}
                    </span>
                  );
                })}
              </div>

              <div className="sort-wrapper">
                <span>Sort by:</span>
                <select
                  className="form-control"
                  style={{
                    height: '36px',
                    padding: '0 12px',
                    width: 'auto',
                    fontSize: '0.85rem',
                  }}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option>Nearest Distance</option>
                  <option>Highest Stock</option>
                  <option>Recently Updated</option>
                </select>
              </div>
            </div>

            <div className="results-map-layout">
              <div className="results-list">
                <div style={{ marginBottom: '8px' }}>
                  <h3
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 700,
                      color: '#111827',
                    }}
                  >
                    {filteredSources.length > 0
                      ? `${filteredSources.length} Blood Source${filteredSources.length > 1 ? 's' : ''} Found for ${selectedGroup}`
                      : `NOT FOUND — 0 Blood Sources for ${selectedGroup}`}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: '#6B7280' }}>
                    Showing verified availability within {radius} radius · Min{' '}
                    {requiredUnits} unit{requiredUnits > 1 ? 's' : ''} ·{' '}
                    {location || 'Central City'} ({urgency})
                  </p>
                </div>

                {filteredSources.length === 0 ? (
                  <div className="not-found-card">
                    <div className="not-found-icon">🔍</div>
                    <h4 className="not-found-title">NOT FOUND</h4>
                    <p className="not-found-desc">
                      No blood bank or hospital within <strong>{radius}</strong>{' '}
                      currently has at least{' '}
                      <strong>
                        {requiredUnits} unit{requiredUnits > 1 ? 's' : ''}
                      </strong>{' '}
                      of <strong>{selectedGroup}</strong>.
                    </p>
                    <div className="not-found-actions">
                      {maxRadiusKm < 50 && (
                        <button
                          type="button"
                          className="btn-secondary btn-call"
                          onClick={() => setRadius('50 km')}
                        >
                          Expand Radius to 50 km
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => {
                          setRadius('25 km');
                          setUnitsRequired(1);
                          setSelectedFilter('All Sources');
                        }}
                      >
                        Reset Filters
                      </button>
                    </div>
                  </div>
                ) : (
                  filteredSources.map((src) => (
                    <div className="result-card" key={src.id}>
                      <div className="result-card-header">
                        <div>
                          <div className="source-name">
                            {src.name}{' '}
                            <span className="badge badge-verified">
                              {src.badge}
                            </span>
                          </div>
                          <div
                            className="meta-info"
                            style={{ marginTop: '6px', marginBottom: '12px' }}
                          >
                            <span>📍 {src.distanceKm} km away</span>
                            <span>🚗 {src.eta}</span>
                            <span style={{ color: '#10B981', fontWeight: 600 }}>
                              🟢 {src.hours}
                            </span>
                          </div>
                        </div>
                        <span className="distance-tag">{src.distanceKm} km</span>
                      </div>

                      <div className="units-available-pills">
                        {src.units.map((u) => (
                          <span
                            key={u.group}
                            className={`unit-pill${
                              u.group === selectedGroup ? ' highlight' : ''
                            }`}
                          >
                            {u.group} ({u.count} Units)
                          </span>
                        ))}
                      </div>

                      <p
                        style={{
                          fontSize: '0.75rem',
                          color: '#9CA3AF',
                          marginBottom: '16px',
                        }}
                      >
                        {src.verifiedAgo}
                      </p>

                      <div className="card-actions">
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() => handleViewDetails(src)}
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() =>
                            showToast(`Navigating to ${src.name}...`, 'info')
                          }
                        >
                          Get Directions
                        </button>
                        <button
                          type="button"
                          className="btn-secondary btn-call"
                          onClick={handleCallBank}
                        >
                          {src.callLabel}
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* MAP AREA */}
              <div className="map-container">
                <div className="map-visual">
                  <div className="map-pin pin-user" title="Your Location">
                    You
                  </div>
                  {filteredSources.slice(0, 3).map((src, idx) => {
                    const pinClasses = [
                      'pin-bank-1',
                      'pin-bank-2',
                      'pin-hospital',
                    ];
                    return (
                      <div
                        key={src.id}
                        className={`map-pin ${pinClasses[idx]}`}
                        title={`${src.name} (${src.distanceKm} km)`}
                      >
                        {src.type === 'hospital' ? '🏥' : '🩸'}
                      </div>
                    );
                  })}
                </div>
                <div className="map-legend">
                  <div className="legend-item">
                    <span className="status-dot status-red"></span> Blood Bank
                  </div>
                  <div className="legend-item">
                    <span
                      className="status-dot"
                      style={{ backgroundColor: '#0EA5E9' }}
                    ></span>{' '}
                    Hospital
                  </div>
                  <div className="legend-item">
                    <span
                      className="status-dot"
                      style={{ backgroundColor: '#3B82F6' }}
                    ></span>{' '}
                    Your Location
                  </div>
                </div>
              </div>
            </div>

            {/* COMPATIBLE DONORS */}
            <section className="donors-section">
              <div className="section-header">
                <h2 className="section-title">Verified Nearby Donors</h2>
                <span className="badge badge-verified">Secure Connect</span>
              </div>

              <div className="donors-grid">
                {matchedDonors.length === 0 ? (
                  <div
                    style={{
                      gridColumn: '1/-1',
                      background: '#fff',
                      padding: '28px',
                      borderRadius: '16px',
                      textAlign: 'center',
                      color: '#6b7280',
                      border: '1px dashed #d1d5db',
                    }}
                  >
                    No verified donors currently listed for {selectedGroup}.{' '}
                    <Link
                      to="/become-a-donor"
                      style={{ color: '#dc2626', fontWeight: 600 }}
                    >
                      Be the first to register!
                    </Link>
                  </div>
                ) : (
                  matchedDonors.map((donor) => {
                    const isRequested = requests.includes(donor.id);
                    const initials = donor.fullName
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase();

                    return (
                      <div className="donor-card" key={donor.id}>
                        <div className="donor-header">
                          <div className="donor-avatar-info">
                            <div className="donor-avatar">{initials}</div>
                            <div>
                              <div className="donor-name">{donor.fullName}</div>
                              <span
                                style={{ fontSize: '0.75rem', color: '#10B981' }}
                              >
                                ✓ Verified Donor
                              </span>
                            </div>
                          </div>
                          <span className="donor-group-badge">
                            {donor.bloodGroup}
                          </span>
                        </div>
                        <div className="donor-details">
                          <span>📍 Approx {donor.distance || '3.5 km'}</span>
                          <span>
                            🕒 Last donated: {donor.lastDonated || 'Recent'}
                          </span>
                          <span>🟢 {donor.status || 'Available'}</span>
                        </div>
                        <button
                          type="button"
                          className="btn-secondary req-btn-action"
                          onClick={() => sendDonorRequest(donor.id)}
                          style={{
                            width: '100%',
                            justifyContent: 'center',
                            backgroundColor: isRequested
                              ? '#d1fae5'
                              : '#FEF2F2',
                            color: isRequested ? '#059669' : '#EF4444',
                            borderColor: isRequested ? '#a7f3d0' : '#FECACA',
                            cursor: 'pointer',
                          }}
                        >
                          {isRequested
                            ? '✓ Request Sent'
                            : 'Send Direct Request'}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </section>
          </div>

          {/* BLOOD AVAILABILITY */}
          <section style={{ marginTop: '48px' }}>
            <div className="section-header">
              <h2 className="section-title">Live Blood Availability Near You</h2>
              <span className="timestamp">
                <span className="status-dot status-green"></span> Last updated 5
                mins ago
              </span>
            </div>

            <div className="availability-grid">
              {AVAILABILITY_CARDS.map((card) => (
                <div className="avail-card" key={card.group}>
                  <div className="avail-group">{card.group}</div>
                  <div className="avail-units">{card.units}</div>
                  <span className={`avail-status ${card.cls}`}>
                    {card.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* EMERGENCY BLOOD REQUEST FORM */}
          <section className="emergency-banner-box">
            <div className="emergency-info">
              <span className="badge badge-emergency">Need Blood Urgently?</span>
              <h2>Broadcast an Emergency Request</h2>
              <p>
                If you cannot find immediate units in blood banks, broadcast a
                verified emergency alert to nearby compatible donors and hospital
                networks instantly.
              </p>
              <p style={{ fontSize: '0.8rem', color: '#6B7280' }}>
                🔒 Your request details will only be shared with verified
                contacts.
              </p>
            </div>

            <div className="emergency-form">
              <div className="form-row">
                <div className="input-wrapper">
                  <label>Patient Blood Group</label>
                  <select
                    className="form-control"
                    value={emgGroup}
                    onChange={(e) => setEmgGroup(e.target.value)}
                  >
                    <option>Select Group</option>
                    <option>O+</option>
                    <option>O-</option>
                    <option>A+</option>
                    <option>A-</option>
                  </select>
                </div>
                <div className="input-wrapper">
                  <label>Units Required</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="e.g. 2"
                    value={emgUnits}
                    onChange={(e) => setEmgUnits(e.target.value)}
                  />
                </div>
              </div>

              <div className="input-wrapper">
                <label>Hospital / Medical Center Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter hospital name and ward"
                  value={emgHospital}
                  onChange={(e) => setEmgHospital(e.target.value)}
                />
              </div>

              <div className="form-row">
                <div className="input-wrapper">
                  <label>Contact Phone</label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter Phone No."
                    value={emgPhone}
                    onChange={(e) => setEmgPhone(e.target.value)}
                  />
                </div>
                <div className="input-wrapper">
                  <label>Required By</label>
                  <select
                    className="form-control"
                    value={emgRequiredBy}
                    onChange={(e) => setEmgRequiredBy(e.target.value)}
                  >
                    <option>Immediately (Emergency)</option>
                    <option>Within 6 Hours</option>
                    <option>Within 24 Hours</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                className="btn-search emergency-btn-label"
                style={{ marginTop: '8px', cursor: 'pointer' }}
                onClick={handleEmergencyBroadcast}
              >
                🚨 Broadcast Emergency Request
              </button>

              {emgBroadcastMsg && (
                <div className="emergency-msg" style={{ display: 'block' }}>
                  🚨 <strong>BROADCAST SENT!</strong> Alerting{' '}
                  {emgBroadcastMsg.units} units of{' '}
                  <strong>{emgBroadcastMsg.group}</strong> to 45 nearby donors
                  &amp; trauma teams for{' '}
                  <strong>{emgBroadcastMsg.hospital}</strong>.
                </div>
              )}
            </div>
          </section>

          {/* BLOOD COMPATIBILITY CHART */}
          <section className="compatibility-card">
            <details>
              <summary
                style={{
                  fontSize: '1.1rem',
                  color: '#111827',
                  fontWeight: 700,
                }}
              >
                <span style={{ color: '#EF4444' }}>🩸</span> Check Quick Blood
                Group Compatibility Matrix
              </summary>
              <div className="compat-grid">
                <div className="compat-item">
                  <strong>O-</strong> Can receive: O-
                </div>
                <div className="compat-item">
                  <strong>O+</strong> Can receive: O+, O-
                </div>
                <div className="compat-item">
                  <strong>A-</strong> Can receive: A-, O-
                </div>
                <div className="compat-item">
                  <strong>A+</strong> Can receive: A+, A-, O+, O-
                </div>
                <div className="compat-item">
                  <strong>B-</strong> Can receive: B-, O-
                </div>
                <div className="compat-item">
                  <strong>B+</strong> Can receive: B+, B-, O+, O-
                </div>
                <div className="compat-item">
                  <strong>AB-</strong> Can receive: AB-, A-, B-, O-
                </div>
                <div className="compat-item">
                  <strong>AB+</strong> Universal Recipient (All)
                </div>
              </div>
            </details>
          </section>

          {/* BECOME A DONOR CTA */}
          <section className="donor-cta-banner">
            <h2>Can&apos;t Find What You Need? Help Save A Life.</h2>
            <p>
              Every donation can save up to 3 lives. Register today as a verified
              donor on the One Drop network.
            </p>
            <Link to="/become-a-donor" className="btn-cta-light">
              Become a Registered Donor →
            </Link>
          </section>
        </div>
      </main>

      <footer>
        <div className="container">
          <p>
            © 2026 One Drop Blood Bank &amp; Healthcare Network. Verified
            emergency platform.
          </p>
          <p
            style={{
              marginTop: '6px',
              color: '#9CA3AF',
              fontSize: '0.75rem',
            }}
          >
            Designed for emergency accessibility, clean compliance, and high
            usability.
          </p>
        </div>
      </footer>
    </div>
  );
}
