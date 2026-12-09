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

export default function SignupPage() {
  const { signup, showToast } = useOneDrop();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaCode, setCaptchaCode] = useState(() => createCaptcha());
  const [terms, setTerms] = useState(false);

  useEffect(() => {
    document.title = 'Sign Up | One Drop Blood Bank';
  }, []);

  const refreshCaptcha = () => {
    setCaptchaCode(createCaptcha());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !password
    ) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }
    if (password !== confirmPassword) {
      showToast('Passwords do not match. Please verify.', 'error');
      return;
    }
    if (password.length < 6) {
      showToast('Password must be at least 6 characters long.', 'error');
      return;
    }
    if (captchaInput.trim().toUpperCase() !== captchaCode.toUpperCase()) {
      showToast('Incorrect Captcha code. Try again.', 'error');
      refreshCaptcha();
      return;
    }
    if (!terms) {
      showToast('Please agree to the terms and conditions.', 'error');
      return;
    }

    const ok = await signup({ firstName, lastName, email, phone, password });
    if (ok) {
      setTimeout(() => navigate('/'), 1200);
    }
  };

  return (
    <div className="page-auth">
      <main className="auth-page">
        <section className="auth-layout" aria-labelledby="signup-title">
          <aside className="auth-visual">
            <div className="visual-content">
              <p className="visual-kicker">Join the movement</p>
              <h1>Be someone’s reason to hope.</h1>
              <p>
                Create your One Drop account and take the first step toward
                helping patients in need.
              </p>
            </div>
          </aside>

          <section className="auth-form-area">
            <header className="auth-heading">
              <span>Become a donor</span>
              <h1 id="signup-title">Create account</h1>
              <p>Register with One Drop in a few simple steps.</p>
            </header>

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="signup-first-name">First name</label>
                  <input
                    type="text"
                    id="signup-first-name"
                    name="first_name"
                    placeholder="Your first name"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="signup-last-name">Last name</label>
                  <input
                    type="text"
                    id="signup-last-name"
                    name="last_name"
                    placeholder="Your last name"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="signup-email">Email address</label>
                <input
                  type="email"
                  id="signup-email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="signup-phone">Phone number</label>
                <input
                  type="tel"
                  id="signup-phone"
                  name="phone"
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="signup-password">Password</label>
                  <input
                    type="password"
                    id="signup-password"
                    name="password"
                    placeholder="Create a password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="signup-confirm-password">
                    Confirm password
                  </label>
                  <input
                    type="password"
                    id="signup-confirm-password"
                    name="confirm_password"
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="captcha-box">
                <div
                  className="captcha-code"
                  id="signup-captcha-code"
                  aria-label="Captcha code"
                >
                  {captchaCode}
                </div>
                <button
                  type="button"
                  className="captcha-refresh-btn"
                  title="Refresh Captcha"
                  onClick={refreshCaptcha}
                >
                  🔄 Refresh
                </button>

                <div className="form-field">
                  <label htmlFor="signup-captcha">Enter the captcha</label>
                  <input
                    type="text"
                    id="signup-captcha"
                    name="captcha"
                    placeholder="Type the code shown"
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    required
                  />
                </div>
              </div>

              <label className="checkbox-label" htmlFor="signup-terms">
                <input
                  type="checkbox"
                  id="signup-terms"
                  name="terms"
                  checked={terms}
                  onChange={(e) => setTerms(e.target.checked)}
                  required
                />
                I agree to the terms and conditions.
              </label>

              <button type="submit" className="submit-button">
                Create Account
              </button>
            </form>

            <p className="auth-switch">
              Already have an account?{' '}
              <Link to="/login" className="text-link">
                Sign in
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
