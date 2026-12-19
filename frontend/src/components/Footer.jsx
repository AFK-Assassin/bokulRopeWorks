import { IconMapPin, IconPhone, IconMail, IconShieldCheck } from './Icons';

export default function Footer({ onOpenQuote, onOpenAdmin, onNavigate, settings }) {
  const companyName = settings?.companyName || 'Bokul Rope Works';
  const tagline = settings?.tagline || '100% Natural Fibre Manufacturer';
  const plantLocation = settings?.plantLocation || 'Howrah, West Bengal, India (PIN: 711114)';
  const phone = settings?.phone || '+91 70446 20790';
  const phoneHref = `tel:${phone.replace(/[^+\d]/g, '')}`;
  const email = settings?.email || 'bokul.rope@gmail.com';
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top-grid">
          {/* Brand Col */}
          <div className="footer-brand-col">
            <div className="brand-logo footer-logo">
              <img 
                src="/images/BRW-logo.webp" 
                alt="Bokul Rope Works Logo" 
                className="brand-logo-img" 
                width="42"
                height="42"
              />
              <div className="brand-text">
                {companyName}
                <span>{tagline}</span>
              </div>
            </div>
            <p className="footer-brand-desc">
              Premier industrial jute rope and cordage manufacturer based in Howrah, West Bengal. Supplying 100% natural fiber solutions across India and global export ports.
            </p>
            <div className="footer-badge-item">
              <IconShieldCheck size={18} className="text-amber" />
              <span>Direct Mill Supply & Custom Specifications</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links-col">
            <h4>Quick Navigation</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#products">Product Catalogue</a></li>
              <li><a href="#process">Manufacturing Process</a></li>
              <li><a href="#applications">Applications & Sectors</a></li>
              <li><a href="#quality">Technical Specifications</a></li>
              <li><a href="#about">About Our Heritage</a></li>
              <li><a href="#contact">Contact Sales Desk</a></li>
              {onOpenAdmin && (
                <li><button onClick={onOpenAdmin} className="footer-admin-link">Owner Portal</button></li>
              )}
            </ul>
          </div>

          {/* Products List */}
          <div className="footer-links-col">
            <h4>Product Categories</h4>
            <ul>
              <li><a href="#products">Jute, Manila & Sisal Ropes</a></li>
              <li><a href="#products">Jute Yarn & Packaging Twines</a></li>
              <li><a href="#products">Traditional Baan & Line Ropes</a></li>
              <li><a href="#products">Marine & Industrial Spunyarn</a></li>
              <li><a href="#products">Natural Jute Carpets & Mats</a></li>
              <li><a href="#products">Burlap Bags & Gunny Sacks</a></li>
              <li><a href="#products">Custom OEM Specifications</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="footer-contact-col">
            <h4>Factory & Sales Office</h4>
            <ul className="footer-contact-list">
              <li>
                <IconMapPin size={16} />
                <span>{plantLocation}</span>
              </li>
              <li>
                <IconPhone size={16} />
                <a href={phoneHref}>{phone}</a>
              </li>
              <li>
                <IconMail size={16} />
                <a href={`mailto:${email}`}>{email}</a>
              </li>
            </ul>
            <div style={{ marginTop: '16px' }}>
              <button className="btn-primary btn-sm" onClick={() => onOpenQuote()}>
                Request a Bulk Quote →
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div className="footer-copy">
            © {new Date().getFullYear()} <strong>Bokul Rope Works</strong>. All rights reserved. Registered in West Bengal, India.
          </div>
          <div className="footer-meta" style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <a 
              href="/privacy-policy" 
              onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate('/privacy-policy'); else window.location.href = '/privacy-policy'; }}
              style={{ color: 'var(--text-light)', textDecoration: 'none' }}
            >
              Privacy Policy
            </a>
            <span style={{ color: 'var(--border)' }}>•</span>
            <a 
              href="/terms-and-conditions" 
              onClick={(e) => { e.preventDefault(); if (onNavigate) onNavigate('/terms-and-conditions'); else window.location.href = '/terms-and-conditions'; }}
              style={{ color: 'var(--text-light)', textDecoration: 'none' }}
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
