import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IconPhone, IconMail } from './Icons';

export default function Navbar({ onOpenQuote, settings }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const phone = settings?.phone || '+91 70446 20790';
  const phoneHref = `tel:${phone.replace(/[^+\d]/g, '')}`;
  const email = settings?.email || 'bokul.rope@gmail.com';
  const companyName = settings?.companyName || 'Bokul Rope Works';
  const locationText = settings?.plantLocation
    ? settings.plantLocation.split('(')[0].trim().replace(/,\s*India$/i, '')
    : 'Howrah, West Bengal';

  const scrollToSection = (targetHash) => {
    const elementId = (targetHash || '#home').replace('#', '');
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState({}, '', targetHash || '#home');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState({}, '', '#home');
    }
  };

  const handleNavClick = (e, targetHash) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    // If on a different path (e.g. admin or login), navigate to root landing page with hash
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/' + (targetHash || '#home'));
      window.dispatchEvent(new PopStateEvent('popstate'));
      // Wait for React to render the landing page, then scroll
      setTimeout(() => scrollToSection(targetHash), 400);
      return;
    }

    // Small delay to let mobile menu close animation finish before scrolling
    setTimeout(() => {
      scrollToSection(targetHash);
    }, 50);
  };

  return (
    <>
      {/* Minimal Top Contact Strip */}
      <div className="topbar">
        <div className="container topbar-container">
          <div className="topbar-left">
            <span>🏭 Direct Jute Rope Mill</span>
            <span className="divider">•</span>
            <span>{locationText}</span>
          </div>
          <div className="topbar-right">
            <a href={phoneHref} className="topbar-link">
              <IconPhone size={13} /> {phone}
            </a>
            <span className="divider">•</span>
            <a href={`mailto:${email}`} className="topbar-link">
              <IconMail size={13} /> {email}
            </a>
          </div>
        </div>
      </div>

      {/* Floating Glass Header */}
      <header className="navbar-wrapper">
        <motion.div 
          className="container nav-container"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <a href="#home" className="brand-logo" onClick={(e) => handleNavClick(e, '#home')}>
            <img 
              src="/images/BRW-logo.webp" 
              alt="Bokul Rope Works Logo" 
              className="brand-logo-img" 
              width="42"
              height="42"
            />
            <div className="brand-text">
              {companyName}
              <span>Natural Fibre Cordage</span>
            </div>
          </a>

          <nav className="desktop-nav">
            <ul className="nav-links">
              <li><a href="#home" onClick={(e) => handleNavClick(e, '#home')}>Home</a></li>
              <li><a href="#products" onClick={(e) => handleNavClick(e, '#products')}>Products</a></li>
              <li><a href="#process" onClick={(e) => handleNavClick(e, '#process')}>Process</a></li>
              <li><a href="#applications" onClick={(e) => handleNavClick(e, '#applications')}>Applications</a></li>
              <li><a href="#quality" onClick={(e) => handleNavClick(e, '#quality')}>Standards</a></li>
              <li><a href="#about" onClick={(e) => handleNavClick(e, '#about')}>About</a></li>
              <li><a href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>Contact</a></li>
            </ul>
          </nav>

          <div className="nav-actions">
            <motion.button 
              className="btn-primary nav-quote-btn" 
              onClick={() => onOpenQuote()}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Request Quote
            </motion.button>
            <button 
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
              <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
              <span className={`bar ${mobileMenuOpen ? 'open' : ''}`}></span>
            </button>
          </div>
        </motion.div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              id="mobile-nav-drawer"
              className="mobile-menu-drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ul className="mobile-nav-links">
                <li><a href="#home" onClick={(e) => handleNavClick(e, '#home')}>Home</a></li>
                <li><a href="#products" onClick={(e) => handleNavClick(e, '#products')}>Products</a></li>
                <li><a href="#process" onClick={(e) => handleNavClick(e, '#process')}>Manufacturing Process</a></li>
                <li><a href="#applications" onClick={(e) => handleNavClick(e, '#applications')}>Applications</a></li>
                <li><a href="#quality" onClick={(e) => handleNavClick(e, '#quality')}>Quality Standards</a></li>
                <li><a href="#about" onClick={(e) => handleNavClick(e, '#about')}>About Us</a></li>
                <li><a href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>Contact Desk</a></li>
              </ul>
              <div style={{ marginTop: '20px' }}>
                <button 
                  className="btn-primary" 
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuote();
                  }}
                >
                  Request a Quote
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
