import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, DoorClosed, Maximize2, LayoutGrid, Columns, GripHorizontal, Box, Building, Crosshair, Layers, Store, CheckCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import ServiceSection from '../components/ServiceSection';
import ProductCard from '../components/ProductCard';
import Story3D from '../components/Story3D';

export default function Home() {
  const [activeServiceTab, setActiveServiceTab] = useState('all');
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash.replace('#', '').toLowerCase();
    if (['doors-windows', 'structural-glazing', 'specialty-works'].includes(hash)) {
      setActiveServiceTab(hash);
    }
  }, [location.hash]);

  const handleServiceTabClick = (tabId) => {
    setActiveServiceTab(tabId);
    setTimeout(() => {
      if (tabId !== 'all') {
        const el = document.getElementById(tabId);
        if (el) {
          const yOffset = -130;
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
      } else {
        const el = document.getElementById('services');
        if (el) {
          const yOffset = -80;
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        }
      }
    }, 60);
  };
  return (
    <div style={{ background: '#050505', color: '#ffffff' }}>
      {/* ═══════ HERO ═══════ */}
      <section className="hero-section" style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        paddingTop: '96px',
        paddingBottom: '4rem',
        overflow: 'hidden',
        background: '#050505',
      }}>
        {/* ─── Full-Bleed Architectural Facade Window Background ─── */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/luxury_facade_window.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
          zIndex: 0,
        }} />

        {/* ─── Smooth Vignette / Gradient Overlay (Exact Match to Image 1) ─── */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, #050505 0%, #050505 34%, rgba(5,5,5,0.88) 52%, rgba(5,5,5,0.2) 78%, rgba(5,5,5,0.45) 100%)',
          zIndex: 1,
        }} />

        <div className="container responsive-hero-grid" style={{
          position: 'relative',
          zIndex: 2,
        }}>
          
          {/* Left Text */}
          <div style={{ paddingRight: 'clamp(0rem, 2vw, 2.5rem)' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.45rem 1.15rem',
              borderRadius: '100px',
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(255,255,255,0.03)',
              fontSize: '0.78rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#d4b86a',
              marginBottom: '2rem'
            }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#d4b86a' }} />
              Premium Aluminum Solutions - Ghana
            </div>
            
            <h1 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.4rem, 4.8vw, 4.8rem)',
              lineHeight: 1.08,
              fontWeight: 700,
              marginBottom: '1.5rem',
              color: '#ffffff',
              letterSpacing: '-0.02em',
            }}>
              We don't just install aluminum — <span style={{ color: '#d4b86a' }}>we install confidence.</span>
            </h1>
            
            <p style={{
              color: 'rgba(255, 255, 255, 0.72)',
              fontSize: 'clamp(1rem, 1.2vw, 1.2rem)',
              lineHeight: 1.75,
              marginBottom: '2.5rem',
              maxWidth: '620px',
            }}>
              To provide exceptional aluminum solutions with unparalleled quality and customer satisfaction. From elegant doors and windows to bold structural facades, DC Aluminum Ventures crafts every frame with durability, beauty and precision.
            </p>
            
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/products" className="btn-primary" style={{ padding: '0.9rem 2.1rem', fontSize: '0.98rem', borderRadius: '6px', fontWeight: 600 }}>
                Explore Our Work <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="btn-outline" style={{ padding: '0.9rem 2.1rem', gap: '0.75rem', fontSize: '0.98rem', borderRadius: '6px', background: 'rgba(15,15,20,0.6)', backdropFilter: 'blur(10px)' }}>
                <Phone size={18} /> Request a Quote
              </Link>
            </div>
          </div>

          {/* Right Floating Staggered Glass Cards (Responsive for Mobile & Desktop) */}
          <div className="hero-cards-wrapper">
            {/* Card 1: Structural Glazing (Top Right) */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              whileHover={{
                y: -6,
                scale: 1.02,
                borderColor: 'rgba(212, 184, 106, 0.35)',
                boxShadow: '0 25px 55px rgba(0,0,0,0.75), 0 0 30px rgba(212,184,106,0.15)'
              }}
              style={{
                width: 'clamp(290px, 22vw, 340px)',
                padding: '1.6rem 1.8rem',
                borderRadius: '16px',
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(25px)',
                WebkitBackdropFilter: 'blur(25px)',
                border: '1.5px solid rgba(212, 184, 106, 0.55)',
                boxShadow: '0 20px 45px rgba(0,0,0,0.6)',
                transition: 'border-color 0.3s ease',
              }}
            >
              <div style={{ width: '40px', height: '40px', background: 'rgba(212, 184, 106, 0.12)', color: '#d4b86a', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                <Building size={22} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: '#ffffff', marginBottom: '0.45rem', fontWeight: 700 }}>Structural Glazing</h3>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.86rem', lineHeight: 1.55, margin: 0 }}>Curtain walls, frameless systems and bold facades.</p>
            </motion.div>

            {/* Card 2: Doors & Windows (Middle) */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              whileHover={{
                y: -6,
                scale: 1.02,
                borderColor: 'rgba(212, 184, 106, 0.35)',
                boxShadow: '0 25px 55px rgba(0,0,0,0.75), 0 0 30px rgba(212,184,106,0.15)'
              }}
              style={{
                width: 'clamp(290px, 22vw, 340px)',
                padding: '1.6rem 1.8rem',
                borderRadius: '16px',
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(25px)',
                WebkitBackdropFilter: 'blur(25px)',
                border: '1.5px solid rgba(212, 184, 106, 0.55)',
                boxShadow: '0 20px 45px rgba(0,0,0,0.6)',
                transition: 'border-color 0.3s ease',
              }}
            >
              <div style={{ width: '40px', height: '40px', background: 'rgba(212, 184, 106, 0.12)', color: '#d4b86a', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                <DoorClosed size={22} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: '#ffffff', marginBottom: '0.45rem', fontWeight: 700 }}>Doors & Windows</h3>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.86rem', lineHeight: 1.55, margin: 0 }}>Sliding, casement, hinge, louver and French systems.</p>
            </motion.div>

            {/* Card 3: Specialty Works (Bottom Right) */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              whileHover={{
                y: -6,
                scale: 1.02,
                borderColor: 'rgba(212, 184, 106, 0.35)',
                boxShadow: '0 25px 55px rgba(0,0,0,0.75), 0 0 30px rgba(212,184,106,0.15)'
              }}
              style={{
                width: 'clamp(290px, 22vw, 340px)',
                padding: '1.6rem 1.8rem',
                borderRadius: '16px',
                background: 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(25px)',
                WebkitBackdropFilter: 'blur(25px)',
                border: '1.5px solid rgba(212, 184, 106, 0.55)',
                boxShadow: '0 20px 45px rgba(0,0,0,0.6)',
                transition: 'border-color 0.3s ease',
              }}
            >
              <div style={{ width: '40px', height: '40px', background: 'rgba(212, 184, 106, 0.12)', color: '#d4b86a', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                <Box size={22} />
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: '#ffffff', marginBottom: '0.45rem', fontWeight: 700 }}>Specialty Works</h3>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.86rem', lineHeight: 1.55, margin: 0 }}>Handrails, pulpits, showcases and custom designs.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════ TRANSITION SEPARATOR ═══════ */}
      <div style={{
        height: '120px',
        background: 'linear-gradient(to bottom, #050505 0%, #050505 100%)',
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(212,184,106,0.3) 50%, transparent 100%)',
        }} />
      </div>

      {/* ═══════ 3D STORYTELLING ═══════ */}
      <Story3D />

      {/* ═══════ SERVICES NAV TABS ═══════ */}
      <div id="services" className="sticky-tabs-bar" style={{ borderBottom: '1px solid rgba(212,184,106,0.2)', position: 'sticky', top: '72px', background: 'rgba(5,5,5,0.92)', backdropFilter: 'blur(15px)', zIndex: 50 }}>
        <div className="container">
          <div className="sticky-tabs-scroll" style={{ display: 'flex', gap: '0.6rem', padding: '1rem 0', overflowX: 'auto' }}>
            {[
              { id: 'all', label: 'All Services' },
              { id: 'doors-windows', label: 'Doors & Windows' },
              { id: 'structural-glazing', label: 'Structural Glazing' },
              { id: 'specialty-works', label: 'Specialty Works' },
            ].map(tab => {
              const isActive = activeServiceTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleServiceTabClick(tab.id)}
                  style={{
                    padding: '0.55rem 1.6rem',
                    background: isActive ? '#d4b86a' : 'rgba(255,255,255,0.03)',
                    color: isActive ? '#050505' : 'rgba(255,255,255,0.7)',
                    border: '1px solid',
                    borderColor: isActive ? '#d4b86a' : 'rgba(255,255,255,0.1)',
                    borderRadius: '100px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.25s ease',
                    boxShadow: isActive ? '0 4px 15px rgba(212,184,106,0.3)' : 'none',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ═══════ DOORS & WINDOWS ═══════ */}
      {(activeServiceTab === 'all' || activeServiceTab === 'doors-windows') && (
        <ServiceSection 
          id="doors-windows"
          subtitle="ELEGANT ENTRANCES, ENGINEERED FOR LIFE"
          title="Doors & Windows"
          description="Premium aluminum doors and windows that blend refined aesthetics with outstanding thermal and acoustic performance."
          imageSrc="/images/Door1.jpeg"
          actions={
            <Link to="/products#doors%20%26%20windows" className="btn-primary" style={{ padding: '0.75rem 1.6rem', fontSize: '0.9rem' }}>
              Explore Doors & Windows in Catalogue <ArrowRight size={16} />
            </Link>
          }
        >
          <ProductCard icon={<DoorClosed size={18} />} title="Hinge Doors" description="Classic single or double-leaf doors with robust hinges and a sleek aluminum finish." index={0} />
          <ProductCard icon={<Maximize2 size={18} />} title="Sliding Doors" description="Smooth-gliding doors that save space while flooding interiors with natural light." index={1} />
          <ProductCard icon={<LayoutGrid size={18} />} title="Casement Windows" description="Outward-opening windows engineered for maximum ventilation and effortless operation." index={2} />
          <ProductCard icon={<Columns size={18} />} title="Sliding Windows" description="Horizontal sliding windows that combine practicality with clean, modern lines." index={3} />
          <ProductCard icon={<GripHorizontal size={18} />} title="Louver Blades" description="Adjustable blades for precise airflow control with a refined architectural look." index={4} />
          <ProductCard icon={<Box size={18} />} title="French Doors" description="Elegant double doors that open wide to connect indoor and outdoor living spaces." index={5} />
        </ServiceSection>
      )}

      {/* ═══════ STRUCTURAL GLAZING ═══════ */}
      {(activeServiceTab === 'all' || activeServiceTab === 'structural-glazing') && (
        <ServiceSection 
          id="structural-glazing"
          subtitle="ARCHITECTURAL FACADES THAT INSPIRE"
          title="Structural Glazing"
          description="Large-scale glass systems that create striking, light-filled building envelopes with minimal visible framing."
          imageSrc="/images/P2.jpeg"
          actions={
            <Link to="/products#structural%20glazing" className="btn-primary" style={{ padding: '0.75rem 1.6rem', fontSize: '0.9rem' }}>
              Explore Structural Glazing in Catalogue <ArrowRight size={16} />
            </Link>
          }
        >
          <ProductCard icon={<Building size={18} />} title="Curtain Walls" description="Large-scale glass facades that create striking, light-filled building envelopes." index={0} />
          <ProductCard icon={<Crosshair size={18} />} title="Frameless Glass Systems" description="Minimal-profile glazing for seamless, uninterrupted panoramic views." index={1} />
          <ProductCard icon={<Layers size={18} />} title="Structural Facades" description="Load-bearing glass systems that push the boundaries of modern architecture." index={2} />
          <ProductCard icon={<Crosshair size={18} />} title="Spider Glazing" description="Point-fixed glass panels for a floating, frameless aesthetic." index={3} />
          <ProductCard icon={<LayoutGrid size={18} />} title="Glass Partitions" description="Interior glass dividers that define spaces without sacrificing openness." index={4} />
          <ProductCard icon={<Store size={18} />} title="Shop Fronts" description="Inviting retail frontages that showcase your business with clarity and style." index={5} />
        </ServiceSection>
      )}

      {/* ═══════ SPECIALTY WORKS ═══════ */}
      {(activeServiceTab === 'all' || activeServiceTab === 'specialty-works') && (
        <ServiceSection 
          id="specialty-works"
          subtitle="BESPOKE METAL & GLASS CRAFTSMANSHIP"
          title="Specialty Works"
          description="Custom-engineered architectural elements tailored to unique institutional, commercial, and luxury residential requirements."
          imageSrc="/images/P1.jpeg"
          actions={
            <Link to="/products#specialty%20works" className="btn-primary" style={{ padding: '0.75rem 1.6rem', fontSize: '0.9rem' }}>
              Explore Specialty Works in Catalogue <ArrowRight size={16} />
            </Link>
          }
        >
          <ProductCard icon={<Store size={18} />} title="Showcase Designs" description="Custom aluminum and tempered glass display units with integrated security locking." index={0} />
          <ProductCard icon={<Box size={18} />} title="Stainless Pulpits & Altars" description="Handcrafted stainless steel and glass church pulpits, collection bowls, and lecterns." index={1} />
          <ProductCard icon={<Layers size={18} />} title="Handrails & Balustrades" description="Polished stainless steel and aluminum glass balustrades for balconies and staircases." index={2} />
          <ProductCard icon={<Columns size={18} />} title="Cashier & Security Grilles" description="Heavy-duty burglar-proof enclosures, teller counters, and reinforced partitions." index={3} />
          <ProductCard icon={<GripHorizontal size={18} />} title="Architectural Sun Louvers" description="Exterior motorized and fixed sunshade aluminum blades for modern facades." index={4} />
          <ProductCard icon={<Maximize2 size={18} />} title="Bespoke Metal Fabrication" description="Custom aluminum, brass, and stainless architectural details fabricated to architect specs." index={5} />
        </ServiceSection>
      )}

      {/* ═══════ OUR STORY ═══════ */}
      <section id="our-story" className="section-padding" style={{ background: '#0a0a0a', borderTop: '1px solid rgba(212,184,106,0.2)' }}>
        <div className="container">
          <div className="story-split-grid" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '5rem', alignItems: 'center' }}>
            
            {/* Left: Overlapping Images in Architectural Golden Frames */}
            <div className="story-images-container" style={{ position: 'relative', height: '600px' }}>
              <div className="golden-frame-wrapper" style={{
                position: 'absolute',
                top: 0, left: 0,
                width: '85%', height: '80%',
              }}>
                <div className="gold-corner gold-corner-tl" />
                <div className="gold-corner gold-corner-tr" />
                <div className="gold-corner gold-corner-bl" />
                <div className="gold-corner gold-corner-br" />
                <div className="golden-frame-inner">
                  <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'url(/images/Personal3.jpeg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'grayscale(15%) contrast(1.05)',
                  }} />
                </div>
              </div>

              <div className="golden-frame-wrapper" style={{
                position: 'absolute',
                bottom: 0, right: 0,
                width: '60%', height: '52%',
                zIndex: 2,
              }}>
                <div className="gold-corner gold-corner-tl" />
                <div className="gold-corner gold-corner-tr" />
                <div className="gold-corner gold-corner-bl" />
                <div className="gold-corner gold-corner-br" />
                <div className="golden-frame-inner">
                  <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'url(/images/Personal2.jpeg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }} />
                </div>
              </div>
            </div>

            {/* Right: Text & Quote */}
            <div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em',
                color: '#d4b86a', textTransform: 'uppercase', marginBottom: '1.5rem'
              }}>
                <div style={{ width: '30px', height: '1px', background: '#d4b86a' }} />
                OUR STORY
              </div>
              
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                lineHeight: 1.1,
                marginBottom: '2rem',
                color: '#ffffff'
              }}>
                Built on craftsmanship, led by <span style={{ color: '#d4b86a' }}>Charles Donkor Kwame</span>
              </h2>

              <p style={{ color: '#a0a0a0', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                Founded on November 21, 2016, DC Aluminum Ventures brings over 16+ years of hands-on industry experience to every project. Led by founder and CEO Charles Donkor Kwame, our team of 12 dedicated professionals serves clients nationwide — all 16 regions of ghana.
              </p>
              
              <p style={{ color: '#a0a0a0', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '3rem' }}>
                To provide exceptional aluminum solutions with unparalleled quality and customer satisfaction. We believe every frame we craft carries a promise — a promise of durability, beauty and precision that stands the test of time.
              </p>

              <div style={{
                borderLeft: '2px solid #d4b86a',
                paddingLeft: '1.5rem',
                marginBottom: '2rem'
              }}>
                <p style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.35rem',
                  fontStyle: 'italic',
                  color: '#ffffff',
                  lineHeight: 1.6,
                  margin: 0
                }}>
                  "We don't just install aluminum — we install confidence. Every frame we craft carries a promise of durability, beauty, and precision that stands the test of time."
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{
                  width: '45px', height: '45px',
                  borderRadius: '50%',
                  background: 'rgba(212, 184, 106, 0.1)',
                  color: '#d4b86a',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '1.1rem'
                }}>
                  CD
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: '#ffffff', fontSize: '0.95rem' }}>Charles Donkor Kwame</div>
                  <div style={{ color: '#a0a0a0', fontSize: '0.8rem' }}>Founder & CEO</div>
                </div>
              </div>

              <div>
                <Link to="/about" className="btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', padding: '0.8rem 1.6rem', fontSize: '0.92rem' }}>
                  Explore Our Full Story & Values <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* ═══════ CERTIFIED BRAND PROFILES & PARTNERS ═══════ */}
      <section id="brands" className="section-padding" style={{
        background: '#050505',
        borderTop: '1px solid rgba(212,184,106,0.2)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', letterSpacing: '0.15em', color: '#d4b86a', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.8rem' }}>
              <div style={{ width: '25px', height: '1px', background: '#d4b86a' }} /> CERTIFIED PARTNERS <div style={{ width: '25px', height: '1px', background: '#d4b86a' }} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)', fontWeight: 700, color: '#ffffff', margin: 0 }}>
              World-Class <span style={{ color: '#d4b86a' }}>Profile Systems</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', maxWidth: '640px', margin: '1rem auto 0', fontSize: '1.05rem', lineHeight: 1.7 }}>
              We fabricate exclusively with certified international and regional extrusion systems engineered for extreme durability, corrosion resistance, and thermal efficiency.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.8rem',
            marginBottom: '4rem',
          }}>
            {[
              {
                name: 'Maxwell Aluminum',
                tagline: 'Heavy-Duty Architectural Profiles',
                desc: 'Premium structural extrusion systems for commercial curtain walls, multi-track sliding panels, and high-rise facades.',
                highlight: '100% Certified 6063-T6 Alloy'
              },
              {
                name: 'Alumax Systems',
                tagline: 'Precision Thermal Breaks',
                desc: 'European-standard insulated profiles designed to minimize heat transfer, improve acoustics, and ensure lifetime smooth gliding.',
                highlight: 'Double Weather-Sealed'
              },
              {
                name: 'Sofaamy Glass & Aluminum',
                tagline: 'High-Impact Architectural Glazing',
                desc: 'Ghanaian industry leader in safety tempered glass, laminated soundproofing panes, and structural spider-fitting hardware.',
                highlight: 'ISO 9001 Certified Glass'
              },
              {
                name: 'Eurotech & Saint-Gobain',
                tagline: 'Solar Control & Low-E Technology',
                desc: 'High-clarity Low-E glass that blocks 85%+ UV radiation while preserving daylight clarity and internal room cooling.',
                highlight: 'Tropical Climate Tested'
              },
            ].map((brand) => (
              <div
                key={brand.name}
                style={{
                  padding: '2rem 1.8rem',
                  borderRadius: '16px',
                  background: 'rgba(255,255,255,0.025)',
                  border: '1.5px solid rgba(212,184,106,0.52)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s ease',
                }}
              >
                <div>
                  <div style={{
                    display: 'inline-block',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#d4b86a',
                    padding: '0.25rem 0.6rem',
                    background: 'rgba(212, 184, 106, 0.1)',
                    borderRadius: '4px',
                    marginBottom: '1rem',
                  }}>
                    Certified Partner
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', color: '#ffffff', marginBottom: '0.4rem', fontWeight: 700 }}>
                    {brand.name}
                  </h3>
                  <div style={{ fontSize: '0.85rem', color: '#d4b86a', fontWeight: 600, marginBottom: '0.85rem' }}>
                    {brand.tagline}
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.88rem', lineHeight: 1.6, margin: 0 }}>
                    {brand.desc}
                  </p>
                </div>
                <div style={{
                  marginTop: '1.5rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid rgba(255,255,255,0.06)',
                  fontSize: '0.78rem',
                  color: 'rgba(255,255,255,0.85)',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}>
                  <CheckCircle size={14} color="#d4b86a" />
                  {brand.highlight}
                </div>
              </div>
            ))}
          </div>

          <div style={{
            textAlign: 'center',
            padding: '2.5rem',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, rgba(212,184,106,0.08) 0%, rgba(255,255,255,0.02) 100%)',
            border: '1.5px solid rgba(212,184,106,0.58)',
          }}>
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: '#ffffff', marginBottom: '0.5rem' }}>
              Require a Custom Brand Specification?
            </h4>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', maxWidth: '550px', margin: '0 auto 1.5rem' }}>
              We source and fabricate to precise architect and structural engineer bill of quantities (BOQ).
            </p>
            <Link to="/contact?service=Structural%20Glazing&inquiry=CustomBrandSpecification#contact-form-section" className="btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '0.9rem' }}>
              Request Technical Spec Sheet <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════ CTA (Final Page Section - Symmetrically Aligned Gold Container) ═══════ */}
      <section className="section-padding" style={{
        position: 'relative',
        padding: '7rem 0 8rem',
        background: '#050505',
        borderTop: '1px solid rgba(212,184,106,0.3)',
        overflow: 'hidden',
      }}>
        <div className="container">
          <div style={{
            position: 'relative',
            width: '100%',
            margin: '0 auto',
            borderRadius: '24px',
            border: '1.5px solid rgba(212,184,106,0.62)',
            padding: 'clamp(3rem, 5vw, 4.75rem) clamp(1.5rem, 4vw, 3.5rem)',
            textAlign: 'center',
            overflow: 'hidden',
            background: 'linear-gradient(135deg, rgba(212,184,106,0.08) 0%, rgba(12,12,14,0.96) 45%, rgba(5,5,5,0.98) 100%)',
            boxShadow: '0 24px 55px rgba(0,0,0,0.65), 0 0 32px rgba(212,184,106,0.1)',
          }}>
            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.1rem, 4.2vw, 3.3rem)',
                color: '#ffffff',
                maxWidth: '780px',
                margin: '0 auto 1.35rem',
                lineHeight: 1.12,
                textAlign: 'center',
              }}>
                Ready to transform your space with <span style={{ color: '#d4b86a' }}>premium aluminum?</span>
              </h2>

              <p style={{
                color: '#d4d4d4',
                fontSize: '1.08rem',
                lineHeight: 1.65,
                maxWidth: '640px',
                margin: '0 auto 2.5rem',
                textAlign: 'center',
              }}>
                We don't just install aluminum — we install confidence. Every frame we craft carries a promise of durability, beauty, and precision that stands the test of time.
              </p>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap', width: '100%' }}>
                <Link to="/contact#contact-form-section" className="btn-primary" style={{ padding: '0.9rem 2.4rem' }}>
                  Get a Free Quote <ArrowRight size={16} />
                </Link>
                <a href="https://wa.me/233271058741" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ padding: '0.9rem 2.4rem', background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(212,184,106,0.55)' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#d4b86a"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
