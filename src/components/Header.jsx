import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './Header.css';

const services = [
  { path: '/database-solution', label: 'Database Solution' },
  { path: '/research-solution', label: 'Research Solution' },
  { path: '/cv-formatting', label: 'CV Formatting' },
  { path: '/recruitment', label: 'Recruitment' },
  { path: '/digital-marketing', label: 'Digital Marketing' },
];

export default function Header() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      <div className="header-top-bar"></div>
      <nav className="header-nav container">
        <Link to="/" className="logo">
          <div className="logo-icon">F</div>
          <div className="logo-text">
            <span className="logo-main">FORTUNE RESEARCH</span>
            <span className="logo-sub">FOR THE PERFECT SOLUTION</span>
          </div>
        </Link>

        <button 
          className={`mobile-menu-btn ${mobileMenuOpen ? 'active' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/about" 
            className={`nav-link ${isActive('/about') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </Link>
          <div 
            className="nav-link-wrapper"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button 
              className={`nav-link nav-link-dropdown ${services.some(s => isActive(s.path)) ? 'active' : ''}`}
              onClick={() => setServicesOpen(!servicesOpen)}
            >
              Services
              <svg className="chevron" width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                <path d="M2 4l4 4 4-4" />
              </svg>
            </button>
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  className="dropdown-menu"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="dropdown-item"
                      onClick={() => { setServicesOpen(false); setMobileMenuOpen(false); }}
                    >
                      {service.label.toUpperCase()}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <Link 
            to="/contact" 
            className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>
          <Link 
            to="/contact" 
            className="nav-cta"
            onClick={() => setMobileMenuOpen(false)}
          >
            Get In Touch
          </Link>
        </div>
      </nav>
    </header>
  );
}
