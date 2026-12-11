"use client";

import { ArrowRight, Boxes, Eye, EyeOff, ShieldCheck, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import ThemeToggle from "./theme-toggle";

type AuthScreenProps = {
  mode: "login" | "signup";
};

function BrandMark() {
  return (
    <span className="auth-brand-mark" aria-hidden="true">
      <i /><i /><i /><i />
    </span>
  );
}

export default function AuthScreen({ mode }: AuthScreenProps) {
  const isSignup = mode === "signup";
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(
      isSignup
        ? "Account creation is not connected yet. This page is a visual preview."
        : "Sign-in is not connected yet. This page is a visual preview.",
    );
  }

  return (
    <main className="auth-page">
      <section className="auth-form-side" aria-labelledby="auth-heading">
        <div className="auth-topbar">
          <Link className="auth-brand" href="/" aria-label="Fakhri home">
            <BrandMark />
            <span>fakhri<span className="auth-brand-dot">.</span></span>
          </Link>
          <ThemeToggle />
        </div>

        <div className="auth-form-content">
          <div className="auth-eyebrow"><span /> AMAZON SELLER WORKSPACE</div>
          <h1 id="auth-heading">{isSignup ? "Get started with Fakhri" : "Welcome back"}</h1>
          <p className="auth-intro">
            {isSignup
              ? "Create your account to keep up with the Fakhri product preview."
              : "Sign in to your account to continue to your seller workspace."}
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            {isSignup && (
              <label className="auth-field" htmlFor="auth-name">
                <span>Full name</span>
                <input
                  autoComplete="name"
                  id="auth-name"
                  name="name"
                  placeholder="Your name"
                  required
                />
              </label>
            )}

            <label className="auth-field" htmlFor="auth-email">
              <span>Email address</span>
              <input
                autoComplete="email"
                id="auth-email"
                name="email"
                placeholder="you@company.com"
                required
                type="email"
              />
            </label>

            <label className="auth-field" htmlFor="auth-password">
              <span>Password</span>
              <span className="auth-password-wrap">
                <input
                  autoComplete={isSignup ? "new-password" : "current-password"}
                  id="auth-password"
                  minLength={8}
                  name="password"
                  placeholder="At least 8 characters"
                  required
                  type={passwordVisible ? "text" : "password"}
                />
                <button
                  aria-label={passwordVisible ? "Hide password" : "Show password"}
                  className="auth-password-toggle"
                  onClick={() => setPasswordVisible(!passwordVisible)}
                  type="button"
                >
                  {passwordVisible ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </span>
            </label>

            {!isSignup && (
              <div className="auth-form-options">
                <label className="auth-remember">
                  <input name="remember" type="checkbox" />
                  <span>Remember me</span>
                </label>
                <button
                  className="auth-text-button"
                  onClick={() => setNotice("Password recovery is not available in this preview.")}
                  type="button"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button className="auth-submit" type="submit">
              {isSignup ? "Create account" : "Login"} <ArrowRight size={16} />
            </button>
          </form>

          {notice && <p aria-live="polite" className="auth-notice" role="status">{notice}</p>}

          <div className="auth-divider"><span>or</span></div>
          <Link className="auth-preview-link" href="/dashboard">
            Explore the dashboard preview <ArrowRight size={15} />
          </Link>

          <p className="auth-switch">
            {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
            <Link href={isSignup ? "/login" : "/signup"}>{isSignup ? "Login" : "Sign up"}</Link>
          </p>
        </div>

        <p className="auth-legal">
          <ShieldCheck size={14} /> Fakhri is a product preview. Account access is not live yet.
        </p>
      </section>

      <aside className="auth-welcome" aria-label="About the Fakhri seller workspace">
        <div className="auth-welcome-orbit auth-welcome-orbit-one" />
        <div className="auth-welcome-orbit auth-welcome-orbit-two" />
        <div className="auth-welcome-content">
          <span className="auth-welcome-kicker">A CLEARER WAY TO SELL</span>
          <h2>{isSignup ? "One calm place to see your business." : "Welcome to a clearer seller day."}</h2>
          <p>Bring your key Amazon store signals into one thoughtful workspace, built to make the busy work feel simpler.</p>

          <div className="auth-showcase-card">
            <div className="auth-showcase-top">
              <span className="auth-showcase-mark"><i /><i /><i /><i /></span>
              <span>SELLER OVERVIEW</span>
              <span className="auth-showcase-live"><i /> PREVIEW</span>
            </div>
            <div className="auth-showcase-title">Your business, at a glance</div>
            <div className="auth-showcase-caption">A sample view of the Fakhri workspace</div>
            <div className="auth-showcase-metrics">
              <div><span><TrendingUp size={14} /> Sales</span><strong>In focus</strong></div>
              <div><span><Boxes size={14} /> Inventory</span><strong>In view</strong></div>
            </div>
            <div className="auth-showcase-chart" aria-hidden="true">
              <span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span />
            </div>
          </div>

          <Link className="auth-learn-link" href="/#platform">
            See what Fakhri is building <ArrowRight size={15} />
          </Link>
        </div>
        <div className="auth-welcome-footer">FAKHRI · AMAZON SELLER WORKSPACE</div>
      </aside>
    </main>
  );
}
