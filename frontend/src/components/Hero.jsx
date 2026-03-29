import React from 'react';
import { useNavigate } from 'react-router-dom';
import { loadUser } from '../utils/storage.js';

export default function Hero() {
  const navigate = useNavigate();
  const user = loadUser();

  function handleCTA() {
    if (user) {
      navigate('/assessment');
    } else {
      navigate('/login');
    }
  }

  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-badge">AI-Powered Career Guidance</div>
        <h1 className="hero-title">
          Discover Your <span className="text-accent">Ideal Career Path</span>
        </h1>
        <p className="hero-subtitle">
          Career Compass analyses your skills, interests, and goals to deliver
          personalised career recommendations and a clear roadmap to get you there.
        </p>
        <div className="hero-actions">
          <button onClick={handleCTA} className="btn btn-primary btn-lg">
            Start Career Assessment
          </button>
          <a href="#how-it-works" className="btn btn-outline btn-lg">
            How It Works
          </a>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="stat-number">50</span>
            <span className="stat-label">Career Paths</span>
          </div>
          <div className="hero-stat">
            <span className="stat-number">AI</span>
            <span className="stat-label">Powered Analysis</span>
          </div>
          <div className="hero-stat">
            <span className="stat-number">Free</span>
            <span className="stat-label">To Use</span>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-compass">🧭</div>
        <div className="hero-orbit hero-orbit-1" />
        <div className="hero-orbit hero-orbit-2" />
      </div>
    </section>
  );
}
