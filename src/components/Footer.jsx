import { Link } from 'react-router-dom';
import { ArrowUpRight, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      background: 'var(--color-bg-secondary)',
      borderTop: '1px solid var(--color-border)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative gradient blob */}
      <div style={{
        position: 'absolute',
        bottom: '-100px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '600px',
        height: '200px',
        background: 'radial-gradient(ellipse, var(--color-accent-glow) 0%, transparent 70%)',
        pointerEvents: 'none',
        opacity: 0.3
      }} />

      <div className="container" style={{ paddingTop: '4.5rem', paddingBottom: '2rem' }}>
        <div className="footer-grid" style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          {/* Brand Column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
              <img src="/images/logo.png" alt="DC Aluminum Ventures Logo" style={{ height: '40px', width: 'auto' }} />
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, maxWidth: '280px' }}>
              Exceptional aluminum solutions with unparalleled quality and customer satisfaction since 2016.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>Navigation</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {['Products', 'About', 'Sustainability', 'Contact'].map(item => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase()}`} style={{
                    color: 'var(--color-text-secondary)',
                    fontSize: '0.9rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    transition: 'all var(--transition-fast)'
                  }}>{item} <ArrowUpRight size={12} style={{ opacity: 0.4 }} /></Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>Services</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {[
                { label: 'Doors & Windows', hash: 'doors & windows' },
                { label: 'Structural Glazing', hash: 'structural glazing' },
                { label: 'Specialty Works', hash: 'specialty works' },
                { label: 'Real Estate & Autos', hash: 'real estate & automobiles' }
              ].map(s => (
                <li key={s.hash}>
                  <Link to={`/products#${encodeURIComponent(s.hash)}`} style={{
                    color: 'var(--color-text-secondary)',
                    fontSize: '0.9rem',
                    transition: 'color var(--transition-fast)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}>{s.label} <ArrowUpRight size={12} style={{ opacity: 0.4 }} /></Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-muted)', marginBottom: '1.25rem' }}>Contact</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <li>Kasoa Jei-River • Serving all regions in Ghana</li>
              <li><a href="mailto:sales@dcaluminumventures.com" style={{ color: 'inherit', textDecoration: 'none' }}>sales@dcaluminumventures.com</a></li>
              <li><a href="tel:+233245637049" style={{ color: 'inherit', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><Phone size={14} /> 024 563 7049</a></li>
              <li><a href="https://wa.me/233271058741" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}><svg width="14" height="14" viewBox="0 0 24 24" fill="#d4b86a"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg> 027 105 8741 (WhatsApp)</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
          borderTop: '1px solid var(--color-border)',
          paddingTop: '1.5rem',
          fontSize: '0.8rem',
          color: 'var(--color-text-muted)'
        }}>
          <span>&copy; {currentYear} DC Aluminum Ventures. All rights reserved.</span>
          <span>Founded by Charles Donkor Kwame</span>
        </div>
      </div>
    </footer>
  );
}
