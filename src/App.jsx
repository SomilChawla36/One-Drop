import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import { OneDropProvider } from './context/OneDropContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import WhyDonatePage from './pages/WhyDonatePage';
import FindBloodPage from './pages/FindBloodPage';
import BecomeDonorPage from './pages/BecomeDonorPage';
import CertificatesPage from './pages/CertificatesPage';
import CommunityPage from './pages/CommunityPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <OneDropProvider>
        <ScrollHandler />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/why-donate" element={<WhyDonatePage />} />
          <Route path="/find" element={<FindBloodPage />} />
          <Route path="/become-a-donor" element={<BecomeDonorPage />} />
          <Route path="/certificates" element={<CertificatesPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Legacy .html route redirects */}
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route
            path="/why-donate.html"
            element={<Navigate to="/why-donate" replace />}
          />
          <Route path="/find.html" element={<Navigate to="/find" replace />} />
          <Route
            path="/become-a-donar.html"
            element={<Navigate to="/become-a-donor" replace />}
          />
          <Route
            path="/certificates.html"
            element={<Navigate to="/certificates" replace />}
          />
          <Route
            path="/community.html"
            element={<Navigate to="/community" replace />}
          />
          <Route path="/login.html" element={<Navigate to="/login" replace />} />
          <Route
            path="/signup.html"
            element={<Navigate to="/signup" replace />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </OneDropProvider>
    </BrowserRouter>
  );
}
