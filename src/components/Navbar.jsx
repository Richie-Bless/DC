import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Only perform scroll-spy on the home page
      if (location.pathname === '/') {
        const scrollY = window.scrollY;
        const brandEl = document.getElementById('brands');
        const storyEl = document.getElementById('our-story');
        const servicesEl = document.getElementById('services');

        if (brandEl && scrollY >= brandEl.offsetTop - 200) {
          setActiveSection('brands');
        } else if (storyEl && scrollY >= storyEl.offsetTop - 200) {
          setActiveSection('our-story');
        } else if (servicesEl && scrollY >= servicesEl.offsetTop - 200) {
          setActiveSection('services');
        } else {
          setActiveSection('home');
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      if (location.hash === '#services') setActiveSection('services');
      else if (location.hash === '#our-story') setActiveSection('our-story');
      else if (location.hash === '#brands') setActiveSection('brands');
      else setActiveSection('home');
    }
  }, [location]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/#services', label: 'Services' },
    { to: '/about', label: 'About' },
    { to: '/sustainability', label: 'Sustainability' },
    { to: '/contact', label: 'Contact' },
  ];

  const handleLinkClick = (e, to) => {
    if (to.includes('#')) {
      const hashId = to.split('#')[1];
      if (location.pathname === '/') {
        e.preventDefault();
        setActiveSection(hashId);
        const element = document.getElementById(hashId);
        if (element) {
          const yOffset = -85;
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
          window.history.pushState(null, '', `#${hashId}`);
        }
      }
    } else if (to === '/' && location.pathname === '/') {
      e.preventDefault();
      setActiveSection('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.pushState(null, '', '/');
    }
  };

  const isLinkActive = (to) => {
    if (to === '/' && location.pathname === '/' && (!location.hash || location.hash === '#' || activeSection === 'home')) return true;
    if (to === '/#services' && location.pathname === '/' && (location.hash === '#services' || activeSection === 'services')) return true;
    if (to === '/products' && location.pathname === '/products') return true;
    if (to === '/about' && location.pathname === '/about') return true;
    if (to === '/sustainability' && location.pathname === '/sustainability') return true;
    if (to === '/contact' && location.pathname === '/contact') return true;
    return false;
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      padding: scrolled ? '0.5rem 0' : '0.85rem 0',
      background: scrolled ? 'rgba(5, 5, 5, 0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" onClick={(e) => handleLinkClick(e, '/')} style={{
          display: 'flex',
          alignItems: 'center',
        }}>
          <img
            src="/images/logo.png"
            alt="DC Aluminum Ventures Logo"
            className="navbar-logo"
            style={{
              height: scrolled ? '56px' : '74px',
              width: 'auto',
              transition: 'height 0.3s ease',
              filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.5))'
            }}
          />
        </Link>

        {/* Desktop Nav - Centered Links */}
        <div className="desktop-nav" style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '1.8rem',
          alignItems: 'center'
        }}>
          {navLinks.map(link => {
            const active = isLinkActive(link.to);
            return (
              <Link
                key={link.label}
                to={link.to}
                onClick={(e) => handleLinkClick(e, link.to)}
                style={{
                  fontSize: '0.9rem',
                  fontWeight: active ? 600 : 500,
                  color: active ? '#d4b86a' : 'var(--color-text-secondary)',
                  transition: 'all var(--transition-fast)',
                  position: 'relative',
                  whiteSpace: 'nowrap',
                }}
              >
                {link.label}
                {active && (
                  <span style={{
                    position: 'absolute',
                    bottom: '-4px',
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: '#d4b86a',
                    borderRadius: '2px',
                  }} />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right CTA */}
        <div className="desktop-nav">
          <Link to="/contact#contact-form-section" className="btn-primary" style={{
            padding: '0.65rem 1.25rem',
            fontSize: '0.875rem',
            whiteSpace: 'nowrap'
          }}>
            Get a Quote <ArrowRight size={16} />
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="mobile-toggle"
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--color-text-primary)',
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0.5rem',
          }}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} color="var(--color-accent)" /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile & Tablet Nav Drawer */}
      {mobileOpen && (
        <div style={{
          position: 'fixed',
          top: scrolled ? '64px' : '74px',
          left: 0,
          right: 0,
          maxHeight: 'calc(100vh - 74px)',
          overflowY: 'auto',
          zIndex: 99,
          background: 'rgba(5, 5, 5, 0.97)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--color-border)',
          padding: '1.5rem 2rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.85)'
        }}>
          {navLinks.map(link => {
            const active = isLinkActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={(e) => {
                  handleLinkClick(e, link.to);
                  setMobileOpen(false);
                }}
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: active ? '#d4b86a' : 'var(--color-text-primary)',
                  background: active ? 'rgba(212, 184, 106, 0.1)' : 'transparent',
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            to="/contact#contact-form-section"
            onClick={() => setMobileOpen(false)}
            className="btn-primary"
            style={{ padding: '0.85rem', textAlign: 'center', marginTop: '0.5rem' }}
          >
            Get a Quote
          </Link>
        </div>
      )}
    </nav>
  );
}

