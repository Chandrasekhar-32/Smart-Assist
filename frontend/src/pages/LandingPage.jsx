
import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=1500&q=85";

function ArrowIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function Header() {
  return (
    <header className="navbar">
      <Link to="/" className="brand" aria-label="SmartAssist home">
        <span className="brand-logo">SA</span>
        <span className="brand-name">SmartAssist</span>
      </Link>

      <nav className="nav-actions" aria-label="Main navigation">
        <Link className="login-link" to="/login">
          Log in
        </Link>
        <Link className="nav-cta" to="/register">
          Get started
        </Link>
      </nav>
    </header>
  );
}

function RecommendationCard() {
  return (
    <aside className="recommendation-card">
      <p className="recommendation-label">
        TODAY'S RECOMMENDATION
      </p>
      <h2>Simplified Explanation</h2>
      <p className="recommendation-message">
        “Your recent score was 40% across 3 attempts —
        a simpler explanation may help.”
      </p>
    </aside>
  );
}

function Hero() {
  return (
    <main className="hero">
      <section className="hero-content">
        <span className="eyebrow">
          AI-driven adaptive learning
        </span>

        <h1>
          Learning that adapts to
          <br className="desktop-break" />{" "}
          <span>how you learn</span>.
        </h1>

        <p className="hero-description">
          SmartAssist watches your quiz performance, figures
          out where you are struggling, and recommends the
          right learning format — simplified text, visuals,
          audio or short recaps — with a reason you can
          actually read.
        </p>

        <div className="hero-actions">
          <Link to="/login" className="primary-button">
            Try the demo <ArrowIcon />
          </Link>

          <Link to="/register" className="secondary-button">
            Create an account
          </Link>
        </div>

        <p className="demo-credentials">
          Demo student:{" "}
          <a href="mailto:chandrasekhar@smartassist.dev">
            chandrasekhar@smartassist.dev
          </a>
          <span> / </span>
          <span>student123</span>
        </p>
      </section>

      <section
        className="hero-visual"
        aria-label="Learning recommendation preview"
      >
        <img
          className="hero-image"
          src={HERO_IMAGE}
          alt="Student studying with a laptop"
        />
        <RecommendationCard />
      </section>
    </main>
  );
}

export default function LandingPage() {
  return (
    <div className="app">
      <Header />
      <Hero />
    </div>
  );
}
