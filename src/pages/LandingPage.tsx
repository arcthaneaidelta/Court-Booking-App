import React from 'react';
import { ArrowRight, Trophy, Clock, Shield } from 'lucide-react';
import './LandingPage.css';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title stagger-1">
              Elevate Your Game at <br />
              <span className="text-gradient">CourtBook Pro</span>
            </h1>
            <p className="hero-subtitle stagger-2">
              Experience the finest tennis and padel courts. Book instantly, play passionately, and enjoy a seamless experience without the hassle.
            </p>
            <div className="hero-actions stagger-4">
              <button className="btn btn-primary btn-lg" onClick={() => onNavigate('dashboard')}>
                Book a Court Now <ArrowRight size={20} />
              </button>
              <button className="btn btn-glass btn-lg" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
                Explore Features
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <div className="section-header text-center mb-8">
            <h2>Why Choose CourtBook?</h2>
            <p className="text-secondary mt-4">Simple, fast, and designed for players who want to focus on the game.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card glass-panel">
              <div className="feature-icon"><Clock size={28} /></div>
              <h3>Instant Booking</h3>
              <p>Book a court in less than 30 seconds. Choose your duration: 1h, 1.5h, or 2h slots.</p>
            </div>
            <div className="feature-card glass-panel">
              <div className="feature-icon"><Shield size={28} /></div>
              <h3>No Double Bookings</h3>
              <p>Our smart calendar prevents overlaps. See real-time availability instantly.</p>
            </div>
            <div className="feature-card glass-panel">
              <div className="feature-icon"><Trophy size={28} /></div>
              <h3>Premium Facilities</h3>
              <p>World-class tennis and padel courts maintained to professional standards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-background"></div>
        <div className="container cta-container">
          <div className="cta-content">
            <h2 className="text-gradient">Ready to Hit the Court?</h2>
            <p>Join our exclusive club today. Experience seamless booking, stunning courts, and a community of passionate players.</p>
            <button className="btn btn-primary btn-lg mt-6" onClick={() => onNavigate('auth')}>
              Get Started Now <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
