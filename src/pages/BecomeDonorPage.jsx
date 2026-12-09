import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useOneDrop } from '../context/OneDropContext';
import '../styles/become-a-donar.css';

export default function BecomeDonorPage() {
  const { currentUser, addDonor, addCertificate, showToast, openModal, closeModal } =
    useOneDrop();

  const [currentStep, setCurrentStep] = useState(1);
  const [form, setForm] = useState({
    fullName: '',
    fatherName: '',
    gender: '',
    dob: '',
    email: '',
    phone: '',
    occupation: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    centre: '',
    bloodGroup: '',
    weight: '',
    lastDonation: '',
    condition: 'No',
    agree: false,
  });

  useEffect(() => {
    document.title = 'Become a Donor — One Drop Blood Bank';
  }, []);

  useEffect(() => {
    if (currentUser) {
      setForm((prev) => ({
        ...prev,
        fullName:
          prev.fullName ||
          `${currentUser.firstName || ''} ${currentUser.lastName || ''}`.trim(),
        email: prev.email || currentUser.email || '',
        phone: prev.phone || currentUser.phone || '',
      }));
    }
  }, [currentUser]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const validateStep = (step) => {
    if (step === 1) {
      if (
        !form.fullName.trim() ||
        !form.email.trim() ||
        !form.phone.trim() ||
        !form.gender ||
        !form.dob
      ) {
        showToast('Please fill all required personal details.', 'error');
        return false;
      }
    }
    if (step === 2) {
      if (!form.city.trim()) {
        showToast('Please specify your city.', 'error');
        return false;
      }
    }
    if (step === 3) {
      if (!form.bloodGroup) {
        showToast('Please select your blood group.', 'error');
        return false;
      }
      if (!form.agree) {
        showToast('Please confirm your eligibility agreement.', 'error');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((s) => Math.min(4, s + 1));
    }
  };

  const handlePrev = () => {
    setCurrentStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const donor = {
      id: 'dnr_' + Date.now(),
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      gender: form.gender,
      dob: form.dob,
      city: form.city || 'Local City',
      centre: form.centre || 'City Hospital Centre',
      bloodGroup: form.bloodGroup,
      weight: form.weight,
      distance: '1.5 km',
      verified: true,
      lastDonated: 'Registered Today',
      status: 'Available Now',
      registeredAt: new Date().toISOString(),
    };

    addDonor(donor);

    const certId = 'CERT-2026-' + Math.floor(100000 + Math.random() * 900000);
    const todayStr = new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    addCertificate({
      id: certId,
      name: donor.fullName,
      email: donor.email,
      bloodGroup: donor.bloodGroup,
      date: todayStr,
      center: donor.centre,
      issuedOn: todayStr,
    });

    showToast(`Registered! Certificate issued: ${certId}`, 'success', 5000);

    openModal(
      '🎉 Registration Successful!',
      <div style={{ textAlign: 'center', padding: '10px 0' }}>
        <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🩸</div>
        <h3 style={{ fontSize: '1.4rem', color: '#111827', marginBottom: '8px' }}>
          Thank You, {donor.fullName}!
        </h3>
        <p style={{ color: '#4b5563', fontSize: '0.95rem', marginBottom: '20px' }}>
          You are now a verified life-saving blood donor with blood group{' '}
          <strong>{donor.bloodGroup}</strong>.
        </p>
        <div
          style={{
            background: '#fef2f2',
            border: '1px dashed #f87171',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '24px',
          }}
        >
          <div
            style={{
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              color: '#dc2626',
              fontWeight: 700,
            }}
          >
            Official Certificate Issued
          </div>
          <div
            style={{
              fontSize: '1.25rem',
              fontWeight: 800,
              color: '#111827',
              margin: '4px 0',
            }}
          >
            {certId}
          </div>
          <span style={{ fontSize: '0.85rem', color: '#6b7280' }}>
            Tamper-proof digital credential stored in One Drop
          </span>
        </div>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <Link
            to="/certificates"
            onClick={closeModal}
            className="btn-continue"
            style={{
              display: 'inline-block',
              textDecoration: 'none',
              padding: '10px 20px',
            }}
          >
            View Certificate
          </Link>
          <Link
            to="/find"
            onClick={closeModal}
            className="btn-back"
            style={{
              display: 'inline-block',
              textDecoration: 'none',
              padding: '10px 20px',
            }}
          >
            Browse Network
          </Link>
        </div>
      </div>
    );
  };

  const stepLabels = ['Personal Info', 'Location', 'Medical', 'Review'];

  return (
    <div className="page-donor">
      <main className="donor-page">
        <div className="donor-grid">
          {/* LEFT : intro */}
          <section className="donor-intro">
            <span className="intro-pill">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="15"
                height="15"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              DONOR REGISTRATION
            </span>

            <h1 className="intro-title">
              Become a <span>life-saver</span> today.
            </h1>

            <p className="intro-desc">
              Registration takes less than 5 minutes. Once registered, you&apos;ll
              be matched with patients who need your blood type.
            </p>

            <ul className="intro-list">
              <li>
                <span className="li-ic">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    width="15"
                    height="15"
                  >
                    <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z" />
                  </svg>
                </span>
                Matched with compatible patients automatically
              </li>
              <li>
                <span className="li-ic">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    width="15"
                    height="15"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M8 12l3 3 5-6" />
                  </svg>
                </span>
                Digital certificate for every donation
              </li>
              <li>
                <span className="li-ic">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    width="15"
                    height="15"
                  >
                    <path d="M12 2s-6 6.5-6 11a6 6 0 0 0 12 0c0-4.5-6-11-6-11z" />
                  </svg>
                </span>
                Nearest donation centre notifications
              </li>
            </ul>

            <figure className="intro-photo">
              <img
                src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=900&q=80"
                alt="Blood donation in progress"
              />
              <figcaption>
                <strong>Join 24,800+ donors</strong>
                <span>making a difference every day</span>
              </figcaption>
            </figure>
          </section>

          {/* RIGHT : form card */}
          <section className="donor-card">
            <div className="steps">
              {stepLabels.map((label, idx) => {
                const stepNum = idx + 1;
                const isActive = currentStep === stepNum;
                const isCompleted = currentStep > stepNum;
                return (
                  <div
                    key={label}
                    className={`step${isActive ? ' active' : ''}${
                      isCompleted ? ' completed' : ''
                    }`}
                  >
                    <span className="dot">{stepNum}</span>
                    <em>{label}</em>
                  </div>
                );
              })}
            </div>

            <form className="donor-form" onSubmit={handleSubmit}>
              {/* Step 1: Personal Info */}
              <div className={`step-panel${currentStep === 1 ? ' active' : ''}`}>
                <h3 className="form-section-title">Personal Info</h3>
                <div className="fields">
                  <div className="field">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="field">
                    <label>Father&apos;s Name</label>
                    <input
                      type="text"
                      name="fatherName"
                      placeholder="Father's full name"
                      value={form.fatherName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="field">
                    <label>Gender</label>
                    <select
                      name="gender"
                      value={form.gender}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        Select...
                      </option>
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Date of Birth</label>
                    <input
                      type="date"
                      name="dob"
                      value={form.dob}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="field">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="field">
                    <label>Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="field field-full">
                    <label>Occupation</label>
                    <input
                      type="text"
                      name="occupation"
                      placeholder="Your profession"
                      value={form.occupation}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Location */}
              <div className={`step-panel${currentStep === 2 ? ' active' : ''}`}>
                <h3 className="form-section-title">Location</h3>
                <div className="fields">
                  <div className="field field-full">
                    <label>Address</label>
                    <input
                      type="text"
                      name="address"
                      placeholder="House / Street"
                      value={form.address}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="field">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      placeholder="City"
                      value={form.city}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="field">
                    <label>State</label>
                    <input
                      type="text"
                      name="state"
                      placeholder="State"
                      value={form.state}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="field">
                    <label>Pincode</label>
                    <input
                      type="text"
                      name="pincode"
                      placeholder="000000"
                      value={form.pincode}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="field">
                    <label>Nearest Centre</label>
                    <select
                      name="centre"
                      value={form.centre}
                      onChange={handleChange}
                    >
                      <option value="" disabled>
                        Select...
                      </option>
                      <option>City Hospital Centre</option>
                      <option>Red Cross Bhavan</option>
                      <option>Community Health Camp</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Step 3: Medical */}
              <div className={`step-panel${currentStep === 3 ? ' active' : ''}`}>
                <h3 className="form-section-title">Medical</h3>
                <div className="fields">
                  <div className="field">
                    <label>Blood Group</label>
                    <select
                      name="bloodGroup"
                      value={form.bloodGroup}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        Select...
                      </option>
                      <option>A+</option>
                      <option>A-</option>
                      <option>B+</option>
                      <option>B-</option>
                      <option>AB+</option>
                      <option>AB-</option>
                      <option>O+</option>
                      <option>O-</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Weight (kg)</label>
                    <input
                      type="number"
                      name="weight"
                      placeholder="e.g. 65"
                      value={form.weight}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="field">
                    <label>Last Donation</label>
                    <input
                      type="date"
                      name="lastDonation"
                      value={form.lastDonation}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="field">
                    <label>Any Medical Condition?</label>
                    <select
                      name="condition"
                      value={form.condition}
                      onChange={handleChange}
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </div>
                  <div className="field field-full check-field">
                    <label className="checkbox">
                      <input
                        type="checkbox"
                        name="agree"
                        checked={form.agree}
                        onChange={handleChange}
                        required
                      />
                      <span>
                        I confirm the information provided is accurate and I&apos;m
                        willing to donate blood.
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Step 4: Review */}
              <div className={`step-panel${currentStep === 4 ? ' active' : ''}`}>
                <h3 className="form-section-title">Review &amp; Submit</h3>
                <div
                  id="step-review-summary"
                  style={{
                    background: '#faf5f5',
                    border: '1px solid #fecaca',
                    borderRadius: '16px',
                    padding: '20px',
                    fontSize: '0.9rem',
                    lineHeight: 1.8,
                    color: '#374151',
                  }}
                >
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '12px',
                    }}
                  >
                    <div>
                      <strong>Full Name:</strong> {form.fullName || '-'}
                    </div>
                    <div>
                      <strong>Blood Group:</strong>{' '}
                      <span style={{ color: '#dc2626', fontWeight: 700 }}>
                        {form.bloodGroup || '-'}
                      </span>
                    </div>
                    <div>
                      <strong>Email:</strong> {form.email || '-'}
                    </div>
                    <div>
                      <strong>Phone:</strong> {form.phone || '-'}
                    </div>
                    <div>
                      <strong>City:</strong> {form.city || 'Not specified'}
                    </div>
                    <div>
                      <strong>Preferred Center:</strong>{' '}
                      {form.centre || 'City Hospital'}
                    </div>
                    <div>
                      <strong>Weight:</strong>{' '}
                      {form.weight ? `${form.weight} kg` : 'Standard'}
                    </div>
                    <div>
                      <strong>Medical Condition:</strong> {form.condition || 'No'}
                    </div>
                  </div>
                  <p
                    style={{
                      marginTop: '14px',
                      fontSize: '0.8rem',
                      color: '#6b7280',
                    }}
                  >
                    🛡️ Upon submission, you will be added to the verified donor
                    network and awarded your Hero&apos;s Certificate.
                  </p>
                </div>
              </div>

              {/* nav buttons */}
              <div className="card-nav">
                {currentStep > 1 && (
                  <button
                    type="button"
                    className="btn-back"
                    id="wizard-prev-btn"
                    onClick={handlePrev}
                  >
                    &#8592; Back
                  </button>
                )}
                {currentStep < 4 ? (
                  <button
                    type="button"
                    className="btn-continue"
                    id="wizard-next-btn"
                    onClick={handleNext}
                  >
                    Next Step &rarr;
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn-continue"
                    id="wizard-submit-btn"
                    style={{ background: '#10b981' }}
                  >
                    Confirm &amp; Register
                  </button>
                )}
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
