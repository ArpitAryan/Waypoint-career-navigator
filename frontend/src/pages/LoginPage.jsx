import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login, signup } from '../api/client';
import Button from '../components/Button';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const passwordInputRef = useRef(null);

  const isSignup = mode === 'signup';

  function handleModeSwitch() {
    setMode((prev) => (prev === 'login' ? 'signup' : 'login'));
    setErrors({});
  }

  function validateFields() {
    const nextErrors = {};

    if (isSignup && !name.trim()) {
      nextErrors.name = 'Enter your full name.';
    }

    if (!email.trim() || !EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!password) {
      nextErrors.password = 'Enter your password.';
    } else if (isSignup && password.length < 8) {
      nextErrors.password = 'Use at least 8 characters.';
    }

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameInputRef.current?.focus();
    } else if (nextErrors.email) {
      emailInputRef.current?.focus();
    } else if (nextErrors.password) {
      passwordInputRef.current?.focus();
    }

    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    if (!validateFields()) return;

    setIsSubmitting(true);
    try {
      if (isSignup) {
        await signup(name, email, password);
      } else {
        await login(email, password);
      }
      navigate('/dashboard');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="login-page">
      <Link to="/" className="login-brand">
        Waypoint
      </Link>

      <main className="login-main">
        <section className="login-card" aria-labelledby="login-heading">
          <p className="eyebrow">{isSignup ? 'Get started' : 'Welcome back'}</p>
          <h1 id="login-heading" className="login-heading">
            {isSignup ? 'Create your account' : 'Log in to your plan'}
          </h1>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            {isSignup ? (
              <div className="login-field">
                <label htmlFor="login-name" className="eyebrow">
                  FULL NAME
                </label>
                <input
                  ref={nameInputRef}
                  id="login-name"
                  type="text"
                  autoComplete="name"
                  className="form-input login-input"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'login-name-error' : undefined}
                />
                {errors.name ? (
                  <p id="login-name-error" className="login-error" role="alert">
                    {errors.name}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div className="login-field">
              <label htmlFor="login-email" className="eyebrow">
                EMAIL
              </label>
              <input
                ref={emailInputRef}
                id="login-email"
                type="email"
                autoComplete="email"
                className="form-input login-input"
                placeholder="you@college.edu"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'login-email-error' : undefined}
              />
              {errors.email ? (
                <p id="login-email-error" className="login-error" role="alert">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div className="login-field">
              <div className="login-label-row">
                <label htmlFor="login-password" className="eyebrow">
                  PASSWORD
                </label>
                {!isSignup ? (
                  <a
                    href="#forgot-password"
                    className="login-forgot"
                    onClick={(event) => {
                      event.preventDefault();
                      // TODO: Connect "Forgot it?" to password reset flow
                    }}
                  >
                    Forgot it?
                  </a>
                ) : null}
              </div>
              <input
                ref={passwordInputRef}
                id="login-password"
                type="password"
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                className="form-input login-input"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'login-password-error' : undefined}
              />
              {errors.password ? (
                <p id="login-password-error" className="login-error" role="alert">
                  {errors.password}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              fullWidth
              className="login-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? 'Logging in...'
                : isSignup
                ? 'Create account'
                : 'Log in'}
            </Button>

            <p className="login-divider">or</p>

            <Button
              type="button"
              variant="secondary"
              fullWidth
              className="login-google-btn"
              onClick={() => {
                // TODO: Connect "Continue with Google" OAuth flow
              }}
            >
              Continue with Google
            </Button>

            <p className="login-switch-row">
              {isSignup ? 'Already have an account? ' : 'New here? '}
              <button
                type="button"
                className="login-switch-btn"
                onClick={handleModeSwitch}
              >
                {isSignup ? 'Log in' : 'Create an account'}
              </button>
            </p>
          </form>
        </section>
      </main>
    </div>
  );
}
