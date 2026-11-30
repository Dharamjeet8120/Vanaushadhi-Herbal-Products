import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import { EyeIcon, EyeOffIcon, LockIcon, UserIcon } from "../components/common/Icons";
import { ROUTES } from "../config/constants";
import { MissingTokenError, loginAdmin } from "../services/authService";
import { getApiError } from "../utils/apiError";
import { isAuthenticated, saveSession } from "../services/authStorage";
import "../styles/login.css";

function getLoginErrorMessage(err) {
  if (err instanceof MissingTokenError) {
    return err.message;
  }

  const status = err.response?.status;

  if (status === 401 || status === 403) {
    return "Username ya password galat hai.";
  }

  if (err.response) {
    return getApiError(err, `Login fail hua. HTTP status: ${status}`);
  }

  return "Backend se connection nahi hua. Check karein ki Spring Boot port 8080 par chal raha hai.";
}

export default function LoginPage() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Pehle se login hai to seedha dashboard
  if (isAuthenticated()) {
    return <Navigate to={ROUTES.dashboard} replace />;
  }

  async function handleLogin(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const token = await loginAdmin(username, password);

      saveSession(token, username);
      navigate(ROUTES.dashboard, { replace: true });
    } catch (err) {
      setError(getLoginErrorMessage(err));
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-brand" aria-hidden="true">
        <div className="login-brand-inner">
          <div className="login-logo">
            <span className="brand-icon">V</span>
            <span>
              <strong>Vanaushadhi</strong>
              <small>Admin Console</small>
            </span>
          </div>

          <h2>Products, categories aur enquiries — sab ek jagah.</h2>
          <ul className="login-points">
            <li>Website ke products aur categories manage karein</li>
            <li>Har enquiry ka status, notes aur follow-up track karein</li>
            <li>Filters, bulk actions aur CSV export</li>
          </ul>
          <p className="login-foot">© {new Date().getFullYear()} RS Vediq International</p>
        </div>
      </section>

      <section className="login-panel">
        <div className="login-card">
          <p className="eyebrow">Welcome back</p>
          <h1>Sign in</h1>
          <p className="subtitle">Admin account se login karein.</p>

          <form onSubmit={handleLogin}>
            <label htmlFor="username">Username</label>
            <div className="login-input">
              <UserIcon width={18} height={18} />
              <input
                id="username"
                type="text"
                placeholder="admin"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                autoFocus
                required
              />
            </div>

            <label htmlFor="password">Password</label>
            <div className="login-input">
              <LockIcon width={18} height={18} />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="login-eye"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOffIcon width={18} height={18} /> : <EyeIcon width={18} height={18} />}
              </button>
            </div>

            {error && (
              <div className="error-message" role="alert">
                {error}
              </div>
            )}

            <button className="login-button" type="submit" disabled={loading}>
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="secure-note">
            <LockIcon width={13} height={13} /> Secure access for authorized administrators
          </p>
        </div>
      </section>
    </main>
  );
}
