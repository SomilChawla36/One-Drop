import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useOneDrop } from '../context/OneDropContext';
import '../styles/style2.css';

function createCaptcha() {
  const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let code = '';
  for (let i = 0; i < 4; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export default function LoginPage() {
  const { login, showToast } = useOneDrop();
  const navigate = useNavigate();

  const [email, setEmail] = useState(
    () => localStorage.getItem('onedrop_remembered_email') || ''
  );
  const [password, setPassword] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaCode, setCaptchaCode] = useState(() => createCaptcha());
  const [rememberMe, setRememberMe] = useState(
    () => Boolean(localStorage.getItem('onedrop_remembered_email'))
  );

  useEffect(() => {
    document.title = 'Sign In | One Drop Blood Bank';
  }, []);

  const refreshCaptcha = () => {
    setCaptchaCode(createCaptcha());
  };

  const handleFillDemo = () => {
    setEmail('demo@onedrop.org');
    setPassword('demo123');
    setCaptchaInput(captchaCode);
    showToast('Demo credentials filled!', 'info');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (captchaInput.trim().toUpperCase() !== captchaCode.toUpperCase()) {
      showToast('Invalid Captcha code. Please try again.', 'error');
      refreshCaptcha();
      return;
    }

    const ok = await login({ email, password, rememberMe });
    if (ok) {
      setTimeout(() => navigate('/'), 1000);
    }
  };

  return (
    <div className="page-auth">
      <main className="auth-page">
        <section className="auth-layout" aria-labelledby="signin-title">
          <aside className="auth-visual">
            <div className="visual-content">
              <p className="visual-kicker">Every drop matters</p>
              <h1>Your kindness can save a life.</h1>
              <p>
                Sign in to continue your journey as part of the One Drop blood
                donation community.
              </p>
            </div>
          </aside>

          <section className="auth-form-area">
            <header className="auth-heading">
              <span>Welcome back</span>
              <h1 id="signin-title">Sign in</h1>
              <p>Access your One Drop account.</p>
            </header>

            <button
              type="button"
              className="demo-helper-btn"
              onClick={handleFillDemo}
            >
              ⚡ Click to Fill Demo Account (demo@onedrop.org)
            </button>

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="signin-email">Email address</label>
                <input
                  type="email"
                  id="signin-email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="signin-password">Password</label>
                <input
                  type="password"
                  id="signin-password"
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="captcha-box">
                <div
                  className="captcha-code"
                  id="signin-captcha-code"
                  aria-label="Captcha code"
                >
                  {captchaCode}
                </div>
                <button
                  type="button"
                  className="captcha-refresh-btn"
                  onClick={refreshCaptcha}
                >
                  🔄 Refresh
                </button>

                <div className="form-field">
                  <label htmlFor="signin-captcha">Enter the captcha</label>
                  <input
                    type="text"
                    id="signin-captcha"
                    name="captcha"
                    placeholder="Type the code shown"
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-options">
                <label className="checkbox-label" htmlFor="remember-me">
                  <input
                    type="checkbox"
                    id="remember-me"
                    name="remember"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  Remember me
                </label>

                <a href="#" className="text-link">
                  Forgot password?
                </a>
              </div>

              <button type="submit" className="submit-button">
                Sign In
              </button>
            </form>

            <p className="auth-switch">
              New to One Drop?{' '}
              <Link to="/signup" className="text-link">
                Create an account
              </Link>
            </p>
          </section>
        </section>

        <footer className="auth-footer">
          <p>&copy; 2024 One Drop Blood Bank. All rights reserved.</p>
        </footer>
      </main>
    </div>
  );
}
