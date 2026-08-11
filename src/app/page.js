"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated, login } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      router.replace("/dashboard");
    }
  }, [router]);

  function handleSubmit(event) {
    event.preventDefault();

    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const result = login(email, password);

      if (!result.success) {
        setError(result.message);
        setLoading(false);
        return;
      }

      router.push("/dashboard");
    }, 500);
  }

  return (
    <main className="login-page">
      {/* Desktop sidebar */}
      <aside className="login-sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark">
            S
          </div>

          <div>
            <div className="brand-name">SPACEBORN</div>
            <div className="brand-subtitle">CORE SYSTEMS</div>
          </div>
        </div>

        <nav className="login-navigation">
          <div className="navigation-label">SYSTEM</div>

          <div className="login-nav-item active">
            <span className="nav-icon">▦</span>
            <span>Dashboard</span>
          </div>

          <div className="login-nav-item">
            <span className="nav-icon">⌕</span>
            <span>Search</span>
          </div>

          <div className="login-nav-item">
            <span className="nav-icon">▤</span>
            <span>Departments</span>
          </div>

          <div className="navigation-label admin-label">ADMIN</div>

          <div className="login-nav-item">
            <span className="nav-icon">◉</span>
            <span>Admin Panel</span>
          </div>

          <div className="login-nav-item">
            <span className="nav-icon">♙</span>
            <span>Accounts</span>
          </div>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user-avatar">A</div>

          <div className="sidebar-user-info">
            <strong>Administrator</strong>
            <span>System Admin</span>
          </div>
        </div>
      </aside>

      {/* Login section */}
      <section className="login-content">
        <div className="login-card">
          <div className="login-logo-area">
            <div className="login-title">SPACEBORN</div>
            <div className="login-subtitle">
              Document Registry
            </div>

            
          </div>

          <div className="login-heading">
            Sign in to your account
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-field">
              <label htmlFor="email">Email</label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                }}
                placeholder="you@spaceborn.com"
                autoComplete="email"
              />
            </div>

            <div className="form-field">
              <label htmlFor="password">Password</label>

              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                  }}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showPassword ? "◉" : "◌"}
                </button>
              </div>
            </div>

            <div
              className={`login-error ${
                error ? "visible" : ""
              }`}
              role="alert"
            >
              {error}
            </div>

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <button
            type="button"
            className="forgot-password"
            onClick={() => {
              setError(
                "Password recovery is disabled in the demo version."
              );
            }}
          >
            Forgot password?
          </button>

          <div className="login-footer">
            © 2026 Spaceborn Core Systems
          </div>
        </div>
      </section>
    </main>
  );
}