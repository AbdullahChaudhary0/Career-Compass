import React from 'react';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import HowItWorks from '../components/HowItWorks.jsx';

export default function LandingPage() {
  return (
    <div className="page-landing">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <section className="cta-section">
          <div className="cta-inner">
            <h2 className="cta-title">Ready to Find Your Path?</h2>
            <p className="cta-subtitle">
              Join thousands of students and professionals who have used Career Compass
              to discover their ideal career direction.
            </p>
            <a href="/register" className="btn btn-primary btn-lg">
              Get Started — It's Free
            </a>
          </div>
        </section>
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Career Compass. Built for the future of work.</p>
      </footer>
    </div>
  );
}
