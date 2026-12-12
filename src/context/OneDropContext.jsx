import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const KEYS = {
  USERS: 'onedrop_users',
  CURRENT_USER: 'onedrop_current_user',
  DONORS: 'onedrop_donors',
  CERTIFICATES: 'onedrop_certificates',
  REQUESTS: 'onedrop_requests',
  EMERGENCY: 'onedrop_emergency_broadcasts',
  DRIVE_BOOKINGS: 'onedrop_drive_bookings',
  COMMUNITY_STORIES: 'onedrop_community_stories',
};

const DEFAULT_USERS = [
  {
    id: 'usr_demo_1',
    firstName: 'Demo',
    lastName: 'Hero',
    email: 'demo@onedrop.org',
    phone: '+91 98765 43210',
    password: 'demo123',
    createdAt: new Date().toISOString(),
  },
];

const DEFAULT_DONORS = [
  {
    id: 'dnr_1',
    fullName: 'Somil Chawla',
    phone: '+919464237448',
    bloodGroup: 'O+',
    city: 'Central City',
    distance: '3.4 km',
    lastDonated: '4 months ago',
    verified: true,
    status: 'Available for emergency call',
  },
  {
    id: 'dnr_2',
    fullName: 'Meera Kapoor',
    bloodGroup: 'O+',
    city: 'Downtown',
    distance: '5.1 km',
    lastDonated: '6 months ago',
    verified: true,
    status: 'Available now',
  },
  {
    id: 'dnr_3',
    fullName: 'Priya Raman',
    bloodGroup: 'O+',
    city: 'Metro West',
    distance: '7.0 km',
    lastDonated: '3 months ago',
    verified: true,
    status: 'Available now',
  },
  {
    id: 'dnr_4',
    fullName: 'John David',
    bloodGroup: 'A-',
    city: 'North Ridge',
    distance: '2.8 km',
    lastDonated: '5 months ago',
    verified: true,
    status: 'Available for emergency call',
  },
  {
    id: 'dnr_5',
    fullName: 'Rohit Verma',
    bloodGroup: 'B+',
    city: 'East End',
    distance: '4.2 km',
    lastDonated: '2 months ago',
    verified: true,
    status: 'Available now',
  },
  {
    id: 'dnr_6',
    fullName: 'Ananya Gupta',
    bloodGroup: 'AB+',
    city: 'South Extension',
    distance: '6.5 km',
    lastDonated: '4 months ago',
    verified: true,
    status: 'Available now',
  },
];

const DEFAULT_CERTIFICATES = [
  {
    id: 'CERT-2026-847213',
    name: 'Aryan Sharma',
    email: 'aryan.s@email.com',
    bloodGroup: 'O+',
    date: '17 August 2026',
    center: 'City Hospital Blood Bank',
    issuedOn: '20 August 2026',
  },
  {
    id: 'CERT-2026-113560',
    name: 'Aryan Sharma',
    email: 'aryan.s@email.com',
    bloodGroup: 'O+',
    date: '12 February 2026',
    center: 'Metro Red Cross Center',
    issuedOn: '14 February 2026',
  },
  {
    id: 'CERT-2026-391802',
    name: 'Priya Patel',
    email: 'priya.p@email.com',
    bloodGroup: 'A+',
    date: '28 July 2026',
    center: 'St. Jude Memorial Hospital',
    issuedOn: '30 July 2026',
  },
];

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('OneDropStore write error:', key, e);
  }
}

const OneDropContext = createContext(null);

export function OneDropProvider({ children }) {
  const [users, setUsers] = useState(() => readStorage(KEYS.USERS, DEFAULT_USERS));
  const [currentUser, setCurrentUser] = useState(() => readStorage(KEYS.CURRENT_USER, null));
  const [donors, setDonors] = useState(() => {
    const saved = readStorage(KEYS.DONORS, DEFAULT_DONORS);
    return saved.map((d) =>
      d.id === 'dnr_1' && (d.fullName === 'Aarav Sharma' || !d.phone)
        ? { ...d, fullName: 'Somil Chawla', phone: '+919464237448' }
        : d
    );
  });
  const [certificates, setCertificates] = useState(() =>
    readStorage(KEYS.CERTIFICATES, DEFAULT_CERTIFICATES)
  );
  const [requests, setRequests] = useState(() => readStorage(KEYS.REQUESTS, []));
  const [emergencyBroadcasts, setEmergencyBroadcasts] = useState(() =>
    readStorage(KEYS.EMERGENCY, [])
  );
  const [driveBookings, setDriveBookings] = useState(() =>
    readStorage(KEYS.DRIVE_BOOKINGS, {})
  );
  const [communityStories, setCommunityStories] = useState(() =>
    readStorage(KEYS.COMMUNITY_STORIES, [])
  );

  const [toasts, setToasts] = useState([]);
  const [modal, setModal] = useState(null);

  // Sync from /api/users (data.json) on mount
  useEffect(() => {
    let cancelled = false;
    async function sync() {
      const urls = ['/api/users', 'http://localhost:3000/api/users'];
      for (const url of urls) {
        try {
          const res = await fetch(url);
          if (res.ok) {
            const dataUsers = await res.json();
            if (!cancelled && Array.isArray(dataUsers) && dataUsers.length > 0) {
              setUsers((prev) => {
                const existingEmails = new Set(prev.map((u) => (u.email || '').toLowerCase()));
                const additions = dataUsers.filter(
                  (u) => u && u.email && !existingEmails.has(u.email.toLowerCase())
                );
                if (additions.length === 0) return prev;
                const merged = [...prev, ...additions];
                writeStorage(KEYS.USERS, merged);
                return merged;
              });
              break;
            }
          }
        } catch {
          // try next fallback
        }
      }
    }
    sync();
    return () => {
      cancelled = true;
    };
  }, []);

  const showToast = useCallback((message, type = 'info', duration = 3800) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type, fading: false }]);
    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, fading: true } : t)));
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 300);
    }, duration);
  }, []);

  const openModal = useCallback((title, content, maxWidth = null) => {
    setModal({ title, content, maxWidth });
  }, []);

  const closeModal = useCallback(() => {
    setModal(null);
  }, []);

  const requestApi = useCallback(async (endpoint, options = {}) => {
    const urls = [endpoint];
    if (typeof window !== 'undefined' && window.location.origin !== 'http://localhost:3000') {
      urls.push(`http://localhost:3000${endpoint}`);
    }
    for (const url of urls) {
      try {
        const res = await fetch(url, {
          ...options,
          headers: {
            'Content-Type': 'application/json',
            ...(options.headers || {}),
          },
        });
        const data = await res.json();
        return { ok: res.ok, status: res.status, data };
      } catch {
        // try next fallback
      }
    }
    return null;
  }, []);

  const login = useCallback(
    async ({ email, password, rememberMe }) => {
      const normalizedEmail = email.trim().toLowerCase();
      let user = null;

      const apiResult = await requestApi('/api/login', {
        method: 'POST',
        body: JSON.stringify({ email: normalizedEmail, password }),
      });

      if (apiResult) {
        if (!apiResult.ok) {
          showToast(apiResult.data?.message || 'Invalid email or password.', 'error');
          return false;
        }
        user = apiResult.data.user;
      } else {
        user = users.find((u) => u.email === normalizedEmail && u.password === password) || null;
      }

      if (!user) {
        showToast('Invalid email or password. Please check your credentials.', 'error');
        return false;
      }

      setCurrentUser(user);
      writeStorage(KEYS.CURRENT_USER, user);

      if (rememberMe) {
        localStorage.setItem('onedrop_remembered_email', normalizedEmail);
      } else {
        localStorage.removeItem('onedrop_remembered_email');
      }

      showToast(`Welcome back, ${user.firstName}!`, 'success');
      return true;
    },
    [requestApi, showToast, users]
  );

  const signup = useCallback(
    async ({ firstName, lastName, email, phone, password }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const payload = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: normalizedEmail,
        phone: (phone || '').trim(),
        password,
      };

      const apiResult = await requestApi('/api/signup', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      if (apiResult) {
        if (!apiResult.ok) {
          showToast(apiResult.data?.message || 'Sign up failed.', 'error');
          return false;
        }
        const newUser = apiResult.data.user;
        setUsers((prev) => {
          if (prev.some((u) => u.email === newUser.email)) return prev;
          const updated = [...prev, newUser];
          writeStorage(KEYS.USERS, updated);
          return updated;
        });
        setCurrentUser(newUser);
        writeStorage(KEYS.CURRENT_USER, newUser);
        showToast(
          `Welcome to One Drop, ${payload.firstName}! Credentials saved to data.json.`,
          'success'
        );
        return true;
      }

      // Fallback when offline / without Node server
      if (users.some((u) => u.email === normalizedEmail)) {
        showToast('An account with this email already exists. Please Sign In.', 'error');
        return false;
      }

      const newUser = {
        id: 'usr_' + Date.now(),
        ...payload,
        createdAt: new Date().toISOString(),
      };
      const updated = [...users, newUser];
      setUsers(updated);
      writeStorage(KEYS.USERS, updated);
      setCurrentUser(newUser);
      writeStorage(KEYS.CURRENT_USER, newUser);
      showToast(
        `Welcome, ${payload.firstName}! (Run "npm start" to save directly to data.json)`,
        'success'
      );
      return true;
    },
    [requestApi, showToast, users]
  );

  const logout = useCallback(() => {
    localStorage.removeItem(KEYS.CURRENT_USER);
    setCurrentUser(null);
    showToast('You have been signed out successfully.', 'info');
  }, [showToast]);

  const addDonor = useCallback((donor) => {
    setDonors((prev) => {
      const updated = [donor, ...prev];
      writeStorage(KEYS.DONORS, updated);
      return updated;
    });
  }, []);

  const addCertificate = useCallback((cert) => {
    setCertificates((prev) => {
      const updated = [cert, ...prev];
      writeStorage(KEYS.CERTIFICATES, updated);
      return updated;
    });
  }, []);

  const sendDonorRequest = useCallback(
    (donorId) => {
      if (requests.includes(donorId)) {
        showToast('You have already sent a request to this donor.', 'info');
        return false;
      }
      const updated = [...requests, donorId];
      setRequests(updated);
      writeStorage(KEYS.REQUESTS, updated);
      showToast('Emergency notification dispatched to donor!', 'success');
      return true;
    },
    [requests, showToast]
  );

  const addEmergencyBroadcast = useCallback(
    (broadcast) => {
      const updated = [...emergencyBroadcasts, broadcast];
      setEmergencyBroadcasts(updated);
      writeStorage(KEYS.EMERGENCY, updated);
      showToast('Emergency SOS Broadcasted across regional network!', 'success', 5000);
    },
    [emergencyBroadcasts, showToast]
  );

  const bookDrive = useCallback(
    (driveKey, booking, title) => {
      const updated = { ...driveBookings, [driveKey]: booking };
      setDriveBookings(updated);
      writeStorage(KEYS.DRIVE_BOOKINGS, updated);
      showToast(`Slot booked for ${title}! We look forward to seeing you.`, 'success');
    },
    [driveBookings, showToast]
  );

  const addCommunityStory = useCallback(
    (story) => {
      const updated = [story, ...communityStories];
      setCommunityStories(updated);
      writeStorage(KEYS.COMMUNITY_STORIES, updated);
      showToast('❤️ Thank you! Your story has been posted to the community wall.', 'success');
    },
    [communityStories, showToast]
  );

  return (
    <OneDropContext.Provider
      value={{
        currentUser,
        login,
        signup,
        logout,
        donors,
        addDonor,
        certificates,
        addCertificate,
        requests,
        sendDonorRequest,
        emergencyBroadcasts,
        addEmergencyBroadcast,
        driveBookings,
        bookDrive,
        communityStories,
        addCommunityStory,
        showToast,
        openModal,
        closeModal,
      }}
    >
      {children}

      {/* Global Toast Container */}
      <div className="od-toast-container">
        {toasts.map((t) => {
          let icon = 'ℹ️';
          if (t.type === 'success') icon = '✅';
          if (t.type === 'error') icon = '⚠️';
          return (
            <div
              key={t.id}
              className={`od-toast ${t.type}`}
              style={
                t.fading ? { opacity: 0, transform: 'translateY(15px)' } : undefined
              }
            >
              <span>{icon}</span> <span>{t.message}</span>
            </div>
          );
        })}
      </div>

      {/* Global Modal */}
      {modal && (
        <div
          id="od-global-modal"
          className="od-modal-backdrop active"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            className="od-modal"
            role="dialog"
            aria-modal="true"
            style={modal.maxWidth ? { maxWidth: modal.maxWidth } : undefined}
          >
            <div className="od-modal-header">
              <h3 className="od-modal-title">{modal.title}</h3>
              <button
                className="od-modal-close"
                aria-label="Close modal"
                onClick={closeModal}
              >
                &times;
              </button>
            </div>
            <div className="od-modal-body">{modal.content}</div>
          </div>
        </div>
      )}
    </OneDropContext.Provider>
  );
}

export function useOneDrop() {
  const ctx = useContext(OneDropContext);
  if (!ctx) throw new Error('useOneDrop must be used inside OneDropProvider');
  return ctx;
}
