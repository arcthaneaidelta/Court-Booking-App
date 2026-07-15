import React from 'react';
import { useDemoState } from '../store/DemoState';
import { Sun, Moon, Menu, X } from 'lucide-react';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate: (page: string) => void;
  currentPage: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, onNavigate, currentPage }) => {
  const { theme, toggleTheme, currentUser, logout } = useDemoState();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', id: 'landing' },
    { name: 'Dashboard', id: 'dashboard' },
  ];

  if (currentUser?.role === 'ADMIN') {
    navLinks.push({ name: 'Admin', id: 'admin' });
  }

  const handleNav = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="layout-wrapper">
      <header className="navbar glass-panel">
        <div className="container nav-container">
          <div className="logo" onClick={() => handleNav('landing')}>
            <div className="logo-icon"></div>
            <span>CourtBook</span>
          </div>

          {/* Desktop Nav */}
          <nav className="desktop-nav">
            {navLinks.map((link) => (
              <button
                key={link.id}
                className={`nav-link ${currentPage === link.id ? 'active' : ''}`}
                onClick={() => handleNav(link.id)}
              >
                {link.name}
              </button>
            ))}
            
            <div className="nav-divider"></div>

            <button className="btn-icon" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {currentUser ? (
              <div className="user-menu">
                <span className="user-name">Hi, {currentUser.name.split(' ')[0]}</span>
                <button className="btn btn-secondary btn-sm" onClick={() => { logout(); handleNav('landing'); }}>Logout</button>
              </div>
            ) : (
              <button className="btn btn-primary" onClick={() => handleNav('auth')}>
                Sign In
              </button>
            )}
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="mobile-toggle">
            <button className="btn-icon" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button className="btn-icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-content">
          {navLinks.map((link) => (
            <button
              key={link.id}
              className={`mobile-link ${currentPage === link.id ? 'active' : ''}`}
              onClick={() => handleNav(link.id)}
            >
              {link.name}
            </button>
          ))}
          {currentUser ? (
            <button className="mobile-link" onClick={() => { logout(); handleNav('landing'); }}>Logout</button>
          ) : (
            <button className="mobile-link" onClick={() => handleNav('auth')}>Sign In</button>
          )}
        </div>
      </div>

      <main className="main-content">
        {children}
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand-section">
              <div className="logo logo-footer" onClick={() => handleNav('landing')}>
                <div className="logo-icon"></div>
                <span>CourtBook</span>
              </div>
              <p className="footer-desc">
                The premier destination for tennis and padel enthusiasts. Elevate your game with world-class facilities.
              </p>
              <div className="footer-socials">
                <button className="social-btn">𝕏</button>
                <button className="social-btn">in</button>
                <button className="social-btn">ig</button>
              </div>
            </div>
            
            <div className="footer-links-grid">
              <div className="footer-col">
                <h4>Platform</h4>
                <a href="#features">Features</a>
                <a href="#courts">Find Courts</a>
                <a href="#pricing">Pricing</a>
              </div>
              <div className="footer-col">
                <h4>Company</h4>
                <a href="#about">About Us</a>
                <a href="#careers">Careers</a>
                <a href="#contact">Contact</a>
              </div>
              <div className="footer-col">
                <h4>Legal</h4>
                <a href="#privacy">Privacy Policy</a>
                <a href="#terms">Terms of Service</a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} CourtBook Premium Demo. Crafted for excellence.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
