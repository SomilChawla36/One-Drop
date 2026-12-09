import React, { useState, useEffect } from 'react';
import { useOneDrop } from '../context/OneDropContext';
import '../styles/certificates.css';

export default function CertificatesPage() {
  const { currentUser, certificates, addCertificate, showToast, openModal } =
    useOneDrop();

  const [activeTab, setActiveTab] = useState('my');

  // My Certificates tab state
  const [lookupName, setLookupName] = useState('');
  const [lookupEmail, setLookupEmail] = useState('');
  const [lookupResults, setLookupResults] = useState(null);

  // Generate tab state
  const [genName, setGenName] = useState('');
  const [genEmail, setGenEmail] = useState('');
  const [genBlood, setGenBlood] = useState('O+');
  const [genDate, setGenDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [genCenter, setGenCenter] = useState('');
  const [previewCert, setPreviewCert] = useState({
    id: 'CERT-2026-847213',
    name: 'Aryan Sharma',
    date: '17 August 2026',
    bloodGroup: 'O+',
    center: 'City Hospital Blood Bank',
    issuedOn: '20 August 2026',
  });

  // Verify tab state
  const [verifyId, setVerifyId] = useState('');
  const [verifyState, setVerifyState] = useState({
    status: 'sample', // 'sample' | 'verified' | 'unverified'
    cert: {
      id: 'CERT-2026-847213',
      name: 'Aryan Sharma',
      date: '17 August 2026',
      bloodGroup: 'O+',
      center: 'City Hospital Blood Bank',
      issuedOn: '20 August 2026',
    },
    query: '',
  });

  useEffect(() => {
    document.title = 'Donation Certificates | One Drop';
  }, []);

  useEffect(() => {
    if (currentUser) {
      setLookupEmail((prev) => prev || currentUser.email || '');
      setLookupName(
        (prev) =>
          prev ||
          `${currentUser.firstName || ''} ${currentUser.lastName || ''}`.trim()
      );
    }
  }, [currentUser]);

  const openCertModal = (cert) => {
    openModal(
      "Official Hero's Certificate",
      <>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div
            className="certificate"
            style={{
              border: '2px solid #dc2626',
              borderRadius: '16px',
              padding: '24px',
              background: '#fffdfd',
              boxShadow: '0 4px 20px rgba(220,38,38,.08)',
            }}
          >
            <div
              style={{
                color: '#dc2626',
                fontSize: '.8rem',
                fontWeight: 700,
                letterSpacing: '1px',
                marginBottom: '6px',
              }}
            >
              ONE DROP BLOOD BANK
            </div>
            <h2
              style={{ fontSize: '1.4rem', color: '#111827', marginBottom: '4px' }}
            >
              Certificate of Appreciation
            </h2>
            <p
              style={{ fontSize: '.85rem', color: '#6b7280', marginBottom: '16px' }}
            >
              This honors and certifies that
            </p>
            <div
              style={{
                fontSize: '1.5rem',
                fontWeight: 800,
                color: '#dc2626',
                marginBottom: '12px',
              }}
            >
              {cert.name}
            </div>
            <p
              style={{
                fontSize: '.85rem',
                color: '#4b5563',
                maxWidth: '400px',
                margin: '0 auto 18px',
                lineHeight: 1.5,
              }}
            >
              generously gave the gift of blood ({cert.bloodGroup}), saving up to
              three human lives.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '10px',
                fontSize: '.8rem',
                borderTop: '1px solid #fecaca',
                paddingTop: '14px',
                textAlign: 'left',
              }}
            >
              <div>
                <strong>Date:</strong> {cert.date}
              </div>
              <div>
                <strong>Blood Group:</strong> {cert.bloodGroup}
              </div>
              <div>
                <strong>Center:</strong> {cert.center}
              </div>
              <div>
                <strong>Credential ID:</strong> {cert.id}
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
          <button
            type="button"
            className="btn-continue"
            onClick={() => window.print()}
            style={{ padding: '10px 24px', cursor: 'pointer' }}
          >
            🖨️ Print / Save PDF
          </button>
        </div>
      </>
    );
  };

  const handleLookup = () => {
    const qEmail = lookupEmail.trim().toLowerCase();
    const qName = lookupName.trim().toLowerCase();

    const matches = certificates.filter(
      (c) =>
        (qEmail && c.email.toLowerCase().includes(qEmail)) ||
        (qName && c.name.toLowerCase().includes(qName))
    );

    setLookupResults(matches);

    if (matches.length === 0) {
      showToast('No certificates found for this query.', 'info');
    } else {
      showToast(`Found ${matches.length} certificate(s)!`, 'success');
    }
  };

  const handleGenerate = () => {
    const name = genName.trim();
    const email = genEmail.trim().toLowerCase();
    if (!name || !email) {
      showToast('Please provide recipient name and email.', 'error');
      return;
    }

    const formattedDate = genDate
      ? new Date(genDate).toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })
      : 'Recent';

    const certId = 'CERT-2026-' + Math.floor(100000 + Math.random() * 900000);
    const newCert = {
      id: certId,
      name,
      email,
      bloodGroup: genBlood || 'O+',
      date: formattedDate,
      center: genCenter.trim() || 'City Hospital Blood Bank',
      issuedOn: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };

    addCertificate(newCert);
    setPreviewCert(newCert);
    showToast(`Certificate ${certId} generated!`, 'success');
    openCertModal(newCert);
  };

  const handleVerify = () => {
    const queryId = verifyId.trim().toUpperCase();
    if (!queryId) {
      showToast(
        'Please enter a credential ID (e.g. CERT-2026-847213).',
        'error'
      );
      return;
    }

    const found = certificates.find((c) => c.id.toUpperCase() === queryId);
    if (found) {
      setVerifyState({ status: 'verified', cert: found, query: queryId });
      showToast('Certificate verified authentic!', 'success');
    } else {
      setVerifyState({ status: 'unverified', cert: null, query: queryId });
      showToast('Invalid certificate ID.', 'error');
    }
  };

  return (
    <div className="page-certificates">
      <div className="page">
        <div className="badge">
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
          DONATION CERTIFICATES
        </div>

        <h1>
          Your <span className="accent">proof of heroism</span>
        </h1>

        <p className="subtitle">
          Every verified donation earns a tamper-proof digital certificate. Look
          up yours, generate a new one, or verify any certificate&apos;s
          authenticity.
        </p>

        <div className="card">
          <input
            type="radio"
            name="cert-tabs"
            id="tab-my"
            className="tab-input"
            checked={activeTab === 'my'}
            onChange={() => setActiveTab('my')}
          />
          <input
            type="radio"
            name="cert-tabs"
            id="tab-generate"
            className="tab-input"
            checked={activeTab === 'generate'}
            onChange={() => setActiveTab('generate')}
          />
          <input
            type="radio"
            name="cert-tabs"
            id="tab-verify"
            className="tab-input"
            checked={activeTab === 'verify'}
            onChange={() => setActiveTab('verify')}
          />

          <div className="tabs">
            <label className="tab-label" htmlFor="tab-my">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              My Certificates
            </label>
            <label className="tab-label" htmlFor="tab-generate">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              Generate Certificate
            </label>
            <label className="tab-label" htmlFor="tab-verify">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <path d="M14 14h3v3h-3zM19 14h2M14 19h2M19 19h2" />
              </svg>
              Verify Certificate
            </label>
          </div>

          {/* ===================== MY CERTIFICATES ===================== */}
          <div className="panel" id="panel-my">
            <div className="panel-content">
              <div className="field">
                <label htmlFor="lookup-name">Full Name</label>
                <input
                  type="text"
                  id="lookup-name"
                  name="name"
                  placeholder="As registered"
                  value={lookupName}
                  onChange={(e) => setLookupName(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="lookup-email">Email Address</label>
                <input
                  type="email"
                  id="lookup-email"
                  name="email"
                  placeholder="you@example.com"
                  value={lookupEmail}
                  onChange={(e) => setLookupEmail(e.target.value)}
                />
              </div>
              <p className="hint">Try: aryan.s@email.com or priya.p@email.com</p>
              <button className="btn" type="button" onClick={handleLookup}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                Look Up Certificates
              </button>

              <div className="preview-divider">
                <span>SAMPLE RESULT</span>
              </div>

              <div className="mycert-list">
                {lookupResults === null ? (
                  <>
                    <div className="mycert-item">
                      <div className="mycert-item-left">
                        <div className="mycert-icon">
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
                        </div>
                        <div>
                          <div className="mycert-title">
                            Donation on 17 August 2026
                          </div>
                          <div className="mycert-sub">CERT-2026-847213</div>
                        </div>
                      </div>
                      <span
                        className="mycert-view"
                        onClick={() => openCertModal(certificates[0])}
                        style={{ cursor: 'pointer' }}
                      >
                        View
                      </span>
                    </div>

                    <div className="mycert-item">
                      <div className="mycert-item-left">
                        <div className="mycert-icon">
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
                        </div>
                        <div>
                          <div className="mycert-title">
                            Donation on 12 February 2026
                          </div>
                          <div className="mycert-sub">CERT-2026-113560</div>
                        </div>
                      </div>
                      <span
                        className="mycert-view"
                        onClick={() => openCertModal(certificates[1])}
                        style={{ cursor: 'pointer' }}
                      >
                        View
                      </span>
                    </div>
                  </>
                ) : lookupResults.length === 0 ? (
                  <div
                    style={{
                      padding: '20px',
                      textAlign: 'center',
                      color: '#6b7280',
                      background: '#f9fafb',
                      borderRadius: '12px',
                    }}
                  >
                    No certificates found. Try &quot;aryan.s@email.com&quot; or
                    donate to earn your first certificate!
                  </div>
                ) : (
                  lookupResults.map((cert) => (
                    <div className="mycert-item" key={cert.id}>
                      <div className="mycert-item-left">
                        <div className="mycert-icon">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <circle cx="12" cy="8" r="6" />
                            <path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5" />
                          </svg>
                        </div>
                        <div>
                          <div className="mycert-title">
                            Donation on {cert.date} ({cert.bloodGroup})
                          </div>
                          <div className="mycert-sub">
                            {cert.id} &bull; {cert.name}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="mycert-view"
                        style={{
                          border: 'none',
                          cursor: 'pointer',
                          background: 'transparent',
                          color: '#dc2626',
                          fontWeight: 700,
                        }}
                        onClick={() => openCertModal(cert)}
                      >
                        View Certificate
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* ===================== GENERATE CERTIFICATE ===================== */}
          <div className="panel" id="panel-generate">
            <div className="panel-content">
              <div className="field">
                <label htmlFor="gen-name">Full Name</label>
                <input
                  type="text"
                  id="gen-name"
                  name="name"
                  placeholder="e.g. Aryan Sharma"
                  value={genName}
                  onChange={(e) => setGenName(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="gen-email">Email Address</label>
                <input
                  type="email"
                  id="gen-email"
                  name="email"
                  placeholder="you@example.com"
                  value={genEmail}
                  onChange={(e) => setGenEmail(e.target.value)}
                />
              </div>
              <div className="field field-row">
                <div>
                  <label htmlFor="gen-blood">Blood Group</label>
                  <select
                    id="gen-blood"
                    name="blood"
                    value={genBlood}
                    onChange={(e) => setGenBlood(e.target.value)}
                  >
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="gen-date">Donation Date</label>
                  <input
                    type="date"
                    id="gen-date"
                    name="date"
                    value={genDate}
                    onChange={(e) => setGenDate(e.target.value)}
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="gen-center">Donation Center</label>
                <input
                  type="text"
                  id="gen-center"
                  name="center"
                  placeholder="e.g. City Hospital Blood Bank"
                  value={genCenter}
                  onChange={(e) => setGenCenter(e.target.value)}
                />
              </div>
              <button className="btn" type="button" onClick={handleGenerate}>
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
                Generate Certificate
              </button>

              <div className="preview-divider">
                <span>SAMPLE CERTIFICATE</span>
              </div>

              <div className="certificate">
                <div className="cert-seal">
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
                </div>
                <div className="cert-kicker">CERTIFICATE OF APPRECIATION</div>
                <div className="cert-title">Blood Donation Recognition</div>
                <div className="cert-subtitle">This certifies that</div>
                <div className="cert-name">{previewCert.name}</div>
                <p className="cert-desc">
                  has generously donated blood, helping save lives and support our
                  community&apos;s health. We honor this act of heroism.
                </p>
                <div className="cert-details">
                  <div>
                    <div className="cert-detail-label">DONATION DATE</div>
                    <div className="cert-detail-value">{previewCert.date}</div>
                  </div>
                  <div>
                    <div className="cert-detail-label">BLOOD GROUP</div>
                    <div className="cert-detail-value">
                      {previewCert.bloodGroup}
                    </div>
                  </div>
                  <div>
                    <div className="cert-detail-label">DONATION CENTER</div>
                    <div className="cert-detail-value">{previewCert.center}</div>
                  </div>
                  <div>
                    <div className="cert-detail-label">ISSUED ON</div>
                    <div className="cert-detail-value">
                      {previewCert.issuedOn}
                    </div>
                  </div>
                </div>
                <div className="cert-id">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <path d="M14 14h3v3h-3zM19 14h2M14 19h2M19 19h2" />
                  </svg>
                  {previewCert.id}
                </div>
              </div>
            </div>
          </div>

          {/* ===================== VERIFY CERTIFICATE ===================== */}
          <div className="panel" id="panel-verify">
            <div className="panel-content">
              <div className="field">
                <label htmlFor="verify-id">Credential ID</label>
                <input
                  type="text"
                  id="verify-id"
                  name="id"
                  placeholder="e.g. CERT-2026-847213"
                  value={verifyId}
                  onChange={(e) => setVerifyId(e.target.value)}
                />
              </div>
              <p className="hint">
                Enter the credential ID printed on the certificate to confirm
                it&apos;s genuine.
              </p>
              <button className="btn" type="button" onClick={handleVerify}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Verify Certificate
              </button>

              <div className="preview-divider">
                <span>SAMPLE RESULT</span>
              </div>

              {verifyState.status === 'unverified' ? (
                <div className="verify-result unverified">
                  <div
                    className="verify-status-row"
                    style={{
                      color: '#ef4444',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      width="22"
                      height="22"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="m15 9-6 6M9 9l6 6" />
                    </svg>
                    Not Found — Invalid Credential ID
                  </div>
                  <p
                    style={{
                      marginTop: '10px',
                      fontSize: '.9rem',
                      color: '#6b7280',
                    }}
                  >
                    No record found for &quot;
                    <strong>{verifyState.query}</strong>&quot;. Check for typos
                    or verify it was issued by One Drop.
                  </p>
                </div>
              ) : (
                <div className="verify-result verified">
                  <div className="verify-status-row ok">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    {verifyState.status === 'verified'
                      ? 'Verified — This Certificate Is Authentic & Officially Registered'
                      : 'Verified — this certificate is authentic'}
                  </div>
                  <div className="verify-grid">
                    <div>
                      <div className="verify-item-label">DONOR NAME</div>
                      <div className="verify-item-value">
                        {verifyState.cert.name}
                      </div>
                    </div>
                    <div>
                      <div className="verify-item-label">CREDENTIAL ID</div>
                      <div className="verify-item-value">
                        {verifyState.cert.id}
                      </div>
                    </div>
                    <div>
                      <div className="verify-item-label">DONATION DATE</div>
                      <div className="verify-item-value">
                        {verifyState.cert.date}
                      </div>
                    </div>
                    <div>
                      <div className="verify-item-label">BLOOD GROUP</div>
                      <div className="verify-item-value">
                        {verifyState.cert.bloodGroup}
                      </div>
                    </div>
                    <div>
                      <div className="verify-item-label">DONATION CENTER</div>
                      <div className="verify-item-value">
                        {verifyState.cert.center}
                      </div>
                    </div>
                    <div>
                      <div className="verify-item-label">ISSUED ON</div>
                      <div className="verify-item-value">
                        {verifyState.cert.issuedOn}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
