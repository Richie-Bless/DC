import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Eye, X, Check, ArrowRight, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }
});

const categories = ['All', 'Doors & Windows', 'Structural Glazing', 'Specialty Works', 'Real Estate & Automobiles'];

const products = [
  // ═══════════════ DOORS & WINDOWS ═══════════════
  {
    id: 'frosted-cubicle-doors',
    name: 'Aluminum Frosted Bathroom & Cubicle Doors',
    category: 'Doors & Windows',
    badge: 'Moisture Resistant',
    desc: 'Heavy-duty aluminum partition cubicles and privacy shower doors fabricated with moisture-resistant Maxwell profiles and frosted safety glass.',
    img: '/images/Door1.jpeg',
    imgPosition: 'center 30%',
    features: ['Moisture & corrosion proof aluminum frames', 'Frosted tempered glass for optimal privacy', 'Heavy-gauge Maxwell Corp aluminum profiles', 'Precision water-sealed silicone perimeter']
  },
  {
    id: 'retractable-mosquito-screens',
    name: 'Pleated Retractable Mosquito Screen Doors',
    category: 'Doors & Windows',
    badge: 'Insect Defense',
    desc: 'Modern retractable pleated mesh doors designed to keep insects and mosquitoes out while allowing maximum natural airflow and effortless magnetic latching.',
    img: '/images/Door2.jpeg',
    imgPosition: 'center 20%',
    features: ['High-tensile pleated fiberglass insect mesh', 'Smooth magnetic glide closure mechanism', 'Retrofit design for single and double doors', 'Discreet low-profile aluminum guide track']
  },
  {
    id: 'frameless-glass-doors',
    name: 'Commercial Frameless Glass & Sliding Doors',
    category: 'Doors & Windows',
    badge: 'Heavy Tempered',
    desc: 'Modern high-traffic commercial glass swing and sliding entrance systems fitted with brushed stainless steel pull handles and security roller grille compatibility.',
    img: '/images/Slidingdoor.jpeg',
    imgPosition: 'center center',
    features: ['10mm & 12mm certified tempered safety glass', 'Hydraulic floor-spring pivot hardware', 'Solid brushed stainless architectural pull handles', 'Integrated security locking & roller grille compatibility']
  },
  {
    id: 'white-grid-windows',
    name: 'White Architectural Grid Sliding Windows',
    category: 'Doors & Windows',
    badge: 'Maxwell Profiles',
    desc: 'Classic white powder-coated sliding windows built with certified Maxwell profiles, solar-reflective blue glass, and internal architectural muntin grids.',
    img: '/images/W1.jpeg',
    imgPosition: 'center center',
    features: ['Original Maxwell Corp structural aluminum', 'UV-protective blue solar reflective glass', 'Integrated fine mosquito wire mesh screen', 'Smooth dual-wheel stainless roller bearings']
  },
  {
    id: 'bronze-security-windows',
    name: 'Bronze Sliding Windows with Decorative Grids',
    category: 'Doors & Windows',
    badge: 'Ornate Security',
    desc: 'Luxury bronze-finish aluminum sliding windows featuring handcrafted internal decorative gold floral burglar proofing and heat-reflective glass.',
    img: '/images/W2.jpeg',
    imgPosition: 'center center',
    features: ['Durable bronze electro-anodized finish', 'Built-in decorative burglar-proof internal grids', 'Reflective tinted panes for heat reduction', 'Heavy acoustic and weather dust seals']
  },
  {
    id: 'burglar-proof-windows',
    name: 'Burglar-Proof Sliding Windows & On-Site Fitting',
    category: 'Doors & Windows',
    badge: 'Site Installed',
    desc: 'Complete residential window systems engineered with robust integrated burglar-proof bars, precision-fitted and masonry-sealed on site for maximum security.',
    img: '/images/Projects.jpeg',
    imgPosition: 'center 35%',
    features: ['Integrated heavy-duty security grilles', 'Precision on-site alignment & masonry anchor fitting', 'Weatherproof silicone & airtight perimeter seal', 'Custom sizing tailored to wall dimensions']
  },

  // ═══════════════ STRUCTURAL GLAZING ═══════════════
  {
    id: 'structural-glazing-facades',
    name: 'Double-Height Structural Glazing & Curtain Walls',
    category: 'Structural Glazing',
    badge: 'High-Rise Facade',
    desc: 'High-impact double-height glass facades and commercial curtain walls engineered with solar-control reflective glass and structural aluminum mullions.',
    img: '/images/P2.jpeg',
    imgPosition: 'center 30%',
    features: ['Engineered structural mullions & transoms', 'High UV-reflective Low-E energy glass', 'Wind-load certified structural design', 'Impressive two-storey light-flooded building facade']
  },
  {
    id: 'curtain-facades',
    name: 'Architectural Building Envelopes & Curtain Walls',
    category: 'Structural Glazing',
    badge: 'Alumax Certified',
    desc: 'Multi-level commercial glass facades and building envelopes fabricated with certified Alumax structural profiles for modern corporate and luxury builds.',
    img: '/images/Personal3.jpeg',
    imgPosition: 'center 25%',
    features: ['Certified Alumax structural profiles', 'Weather-tight silicone structural glazing', 'Thermal break & acoustic noise dampening', 'On-site precision installation by master glaziers']
  },
  {
    id: 'arched-glazing',
    name: 'Arched Structural Glazing & High-Ceiling Windows',
    category: 'Structural Glazing',
    badge: 'Custom Arched',
    desc: 'Custom arched and grand geometric structural glass systems fabricated to custom radii, installed with professional scaffolding and precision alignment.',
    img: '/images/Personal2.jpeg',
    imgPosition: 'center 20%',
    features: ['Custom arched profile bending & radial transoms', 'Scaffold-certified precision high-altitude install', 'High-impact structural silicone bonding', 'D&C Aluminum Ventures certified installation crew']
  },
  {
    id: 'canopies',
    name: 'Architectural Glass & Polycarbonate Canopies',
    category: 'Structural Glazing',
    badge: 'UV Weatherproof',
    desc: 'Sleek curved tinted glass and polycarbonate canopy awnings with structural black aluminum brackets providing rain and UV protection for doorways.',
    img: '/images/G3.jpeg',
    imgPosition: 'center center',
    features: ['Curved UV-resistant tinted polycarbonate/glass', 'Heavy-duty structural black aluminum support brackets', 'Integrated water run-off gutter profile', 'Protects doors, windows, and entryways from harsh weather']
  },

  // ═══════════════ SPECIALTY WORKS ═══════════════
  {
    id: 'workshop-fabrication',
    name: 'Custom Workshop Fabrication & Retail Showroom Units',
    category: 'Specialty Works',
    badge: 'Workshop Crafted',
    desc: 'Complete bespoke fabrication at our dedicated workshop, including precision profile mitering, retail display showcases, cashier grilles, and custom hardware.',
    img: '/images/Gemini_Generated_Image_soux6wsoux6wsoux.jpg',
    imgPosition: 'center center',
    features: ['Precision 45° and 90° miter cutting & frame assembly', 'Custom commercial display & retail showcase cabinets', 'Certified heavy-duty handles, rollers, and locksets', 'Direct workshop quality control and testing']
  },
  {
    id: 'commercial-contracts',
    name: 'Multi-Storey Commercial & Institutional Glazing Contracts',
    category: 'Specialty Works',
    badge: 'Commercial Scale',
    desc: 'Large-capacity commercial aluminum window and door contracts for multi-storey residential estates, schools, hotels, and institutional complexes.',
    img: '/images/P1.jpeg',
    imgPosition: 'center 35%',
    features: ['High-volume rapid fabrication capacity', 'Comprehensive scaffolding safety compliance', 'End-to-end site management and quality assurance', 'Uniform precision across dozens of window openings']
  },
  {
    id: 'residential-fabrication',
    name: 'General Structural Aluminum & Residential Housing Works',
    category: 'Specialty Works',
    badge: 'Residential Build',
    desc: 'Turnkey structural aluminum and decorative metal works for two-storey and multi-unit developments, including balustrades, gates, and partitions.',
    img: '/images/P4.jpeg',
    imgPosition: 'center 40%',
    features: ['Custom heavy-gauge metal fabrication', 'Weather-resistant protective powder coatings', 'Structural integrity & prompt project delivery', 'Full residential estate window & door packages']
  },

  // ═══════════════ REAL ESTATE & AUTOMOBILES ═══════════════
  {
    id: 'real-estate-automobiles',
    name: 'Prime Residential Estates, Lands & Automobiles',
    category: 'Real Estate & Automobiles',
    badge: 'Verified Titles',
    desc: 'Facilitating the sale and development of luxury residential estates, prime serviced lands, and quality verified vehicles with complete documentation and seamless legal transfer.',
    img: '/images/Estate.jpeg',
    imgPosition: 'center 40%',
    features: [
      'Prime verified locations across Greater Accra & Ghana',
      'Certified title registration & litigation-free documentation',
      'Turnkey luxury residential estate development',
      'Verified automobile brokerage & vehicle documentation'
    ]
  }
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [previewProduct, setPreviewProduct] = useState(null);
  const location = useLocation();

  // Close preview modal with Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewProduct(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle hash-based navigation (e.g., /products#doors or /products#structural%20glazing)
  useEffect(() => {
    const rawHash = location.hash.replace('#', '').toLowerCase();
    const hash = decodeURIComponent(rawHash).trim();
    if (hash) {
      const matchedCategory = categories.find(c => {
        const cl = c.toLowerCase();
        return cl === hash ||
          (hash.includes('door') && cl.includes('door')) ||
          (hash.includes('window') && cl.includes('window')) ||
          (hash.includes('glaz') && cl.includes('glaz')) ||
          (hash.includes('facade') && cl.includes('glaz')) ||
          (hash.includes('specialty') && cl.includes('specialty')) ||
          (hash.includes('other') && cl.includes('specialty')) ||
          (hash.includes('estate') && cl.includes('estate'));
      });
      if (matchedCategory) {
        setActiveCategory(matchedCategory);
        // Bring category tabs into view
        setTimeout(() => {
          const tabsEl = document.getElementById('category-tabs');
          if (tabsEl) {
            const yOffset = -85;
            const y = tabsEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
          }
        }, 150);
      }
      // Also scroll to a specific product if an exact product ID was targeted
      const el = document.getElementById(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
      }
    }
  }, [location]);

  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <div style={{ paddingTop: '6rem' }}>
      {/* Hero Banner with Authentic High-Impact Project Visual */}
      <section style={{
        position: 'relative',
        minHeight: '45vh',
        display: 'flex',
        alignItems: 'center',
        padding: '6.5rem 0 4.5rem',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(/images/luxury_facade_window.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%',
          filter: 'brightness(0.22)',
          zIndex: -2
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(5,5,5,0.94) 0%, rgba(5,5,5,0.72) 100%)',
          zIndex: -1
        }} />
        <div className="container">
          <motion.div {...fadeUp(0)}>
            <span className="section-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sparkles size={14} color="#d4b86a" /> Our Craftsmanship Catalogue
            </span>
          </motion.div>
          <motion.h1 {...fadeUp(0.1)} style={{ fontSize: 'clamp(2.8rem, 4.5vw, 4.2rem)', marginBottom: '1.2rem', lineHeight: 1.1 }}>
            Products & <span className="text-gradient">Services</span>
          </motion.h1>
          <motion.p {...fadeUp(0.2)} style={{
            color: 'var(--color-text-secondary)',
            fontSize: 'clamp(1.05rem, 1.2vw, 1.25rem)',
            maxWidth: '850px',
            lineHeight: 1.8
          }}>
            Explore our complete portfolio of architectural aluminum systems fabricated and installed across Ghana. Every product shown is crafted with certified profiles from Maxwell, Alumax, and Sofaamy—guaranteeing superior thermal performance, high structural strength, and lasting luxury.
          </motion.p>
        </div>
      </section>

      {/* Category Tabs */}
      <section id="category-tabs" style={{
        position: 'sticky',
        top: '70px',
        zIndex: 50,
        background: 'rgba(5,5,5,0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        padding: '1rem 0',
      }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '0.6rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
            {categories.map(cat => {
              const isActive = activeCategory === cat;
              const count = cat === 'All' ? products.length : products.filter(p => p.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '0.6rem 1.35rem',
                    borderRadius: '100px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    border: '1px solid',
                    borderColor: isActive ? '#d4b86a' : 'rgba(255,255,255,0.1)',
                    background: isActive ? '#d4b86a' : 'rgba(255,255,255,0.03)',
                    color: isActive ? '#050505' : 'rgba(255,255,255,0.7)',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    boxShadow: isActive ? '0 4px 15px rgba(212,184,106,0.35)' : 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                >
                  {cat}
                  <span style={{
                    fontSize: '0.75rem',
                    opacity: isActive ? 0.9 : 0.6,
                    background: isActive ? 'rgba(0,0,0,0.18)' : 'rgba(255,255,255,0.08)',
                    color: isActive ? '#050505' : '#ffffff',
                    padding: '0.1rem 0.5rem',
                    borderRadius: '100px',
                    fontWeight: 700,
                  }}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="section-padding" style={{ paddingTop: '3rem' }}>
        <div className="container">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))', gap: '1.75rem' }}
            >
              {filteredProducts.map((p, i) => (
                <motion.div
                  key={p.id}
                  id={p.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  whileHover={{ y: -6 }}
                  className="glass-panel"
                  style={{
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    border: '1px solid rgba(255,255,255,0.08)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.4)'
                  }}
                >
                  <div>
                    {/* Image Container with Golden Frame */}
                    <div
                      onClick={() => setPreviewProduct(p)}
                      title="Click to view full image in high resolution"
                      style={{
                        padding: '5px 5px 0 5px',
                        background: 'linear-gradient(135deg, #d4b86a 0%, #8f7435 50%, #fcedb6 100%)',
                        borderTopLeftRadius: 'var(--radius-lg)',
                        borderTopRightRadius: 'var(--radius-lg)',
                        cursor: 'pointer',
                        position: 'relative'
                      }}
                    >
                      <div style={{
                        height: '270px',
                        overflow: 'hidden',
                        position: 'relative',
                        borderRadius: 'calc(var(--radius-lg) - 4px) calc(var(--radius-lg) - 4px) 0 0',
                      }}>
                        <div
                          style={{
                            position: 'absolute', inset: 0,
                            backgroundImage: `url(${p.img})`,
                            backgroundSize: 'cover',
                            backgroundPosition: p.imgPosition || 'center center',
                            transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                          }}
                          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
                          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        />
                        <div style={{
                          position: 'absolute', inset: 0,
                          background: 'linear-gradient(to top, rgba(5,5,5,0.7) 0%, rgba(5,5,5,0.1) 50%, transparent 100%)'
                        }} />

                        {/* Category badge */}
                        <div style={{
                          position: 'absolute', top: '0.85rem', left: '0.85rem',
                          padding: '0.3rem 0.75rem',
                          borderRadius: '100px',
                          background: 'rgba(5,5,5,0.75)',
                          backdropFilter: 'blur(10px)',
                          WebkitBackdropFilter: 'blur(10px)',
                          border: '1px solid rgba(212,184,106,0.4)',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          color: 'var(--color-accent)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em'
                        }}>
                          {p.category}
                        </div>

                        {/* Special Feature Badge */}
                        {p.badge && (
                          <div style={{
                            position: 'absolute', top: '0.85rem', right: '0.85rem',
                            padding: '0.3rem 0.75rem',
                            borderRadius: '100px',
                            background: 'rgba(212,184,106,0.92)',
                            color: '#050505',
                            fontSize: '0.7rem',
                            fontWeight: 700,
                            letterSpacing: '0.04em',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.4)'
                          }}>
                            {p.badge}
                          </div>
                        )}

                        {/* Click to Enlarge Floating Hint */}
                        <div style={{
                          position: 'absolute', bottom: '0.75rem', right: '0.85rem',
                          display: 'flex', alignItems: 'center', gap: '0.35rem',
                          padding: '0.3rem 0.65rem',
                          borderRadius: '6px',
                          background: 'rgba(0,0,0,0.65)',
                          backdropFilter: 'blur(8px)',
                          border: '1px solid rgba(255,255,255,0.15)',
                          fontSize: '0.72rem',
                          color: 'rgba(255,255,255,0.85)',
                          fontWeight: 500,
                        }}>
                          <Eye size={13} color="#d4b86a" /> Enlarge
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div style={{ padding: '1.5rem 1.75rem 1rem' }}>
                      <h3 style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        marginBottom: '0.65rem',
                        lineHeight: 1.3,
                        color: '#ffffff'
                      }}>
                        {p.name}
                      </h3>
                      <p style={{
                        color: 'var(--color-text-secondary)',
                        fontSize: '0.9rem',
                        lineHeight: 1.65,
                        marginBottom: '1.2rem'
                      }}>
                        {p.desc}
                      </p>
                      
                      {/* Feature List */}
                      <ul style={{
                        listStyle: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        marginBottom: '1.25rem',
                        padding: 0
                      }}>
                        {p.features.map((f, fi) => (
                          <li key={fi} style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.55rem',
                            fontSize: '0.82rem',
                            color: 'rgba(255,255,255,0.8)',
                            lineHeight: 1.5
                          }}>
                            <span style={{
                              width: '16px', height: '16px',
                              borderRadius: '50%',
                              background: 'rgba(212,184,106,0.15)',
                              border: '1px solid rgba(212,184,106,0.5)',
                              color: '#d4b86a',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                              marginTop: '2px'
                            }}>
                              <Check size={10} strokeWidth={3} />
                            </span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div style={{
                    padding: '0.75rem 1.75rem 1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderTop: '1px solid rgba(255,255,255,0.06)'
                  }}>
                    <button
                      onClick={() => setPreviewProduct(p)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--color-text-secondary)',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        transition: 'color 0.2s ease',
                        padding: 0
                      }}
                      onMouseOver={(e) => e.currentTarget.style.color = '#ffffff'}
                      onMouseOut={(e) => e.currentTarget.style.color = 'var(--color-text-secondary)'}
                    >
                      <Eye size={14} color="#d4b86a" /> View Photo
                    </button>

                    <Link
                      to={`/contact?service=${encodeURIComponent(p.category)}&product=${encodeURIComponent(p.name)}#contact-form-section`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        background: 'rgba(212,184,106,0.1)',
                        border: '1px solid rgba(212,184,106,0.3)',
                        padding: '0.45rem 1rem',
                        borderRadius: '100px',
                        color: '#d4b86a',
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        transition: 'all 0.25s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.background = '#d4b86a';
                        e.currentTarget.style.color = '#050505';
                        e.currentTarget.style.borderColor = '#d4b86a';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = 'rgba(212,184,106,0.1)';
                        e.currentTarget.style.color = '#d4b86a';
                        e.currentTarget.style.borderColor = 'rgba(212,184,106,0.3)';
                      }}
                    >
                      Get a Quote <ChevronRight size={15} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProducts.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--color-text-muted)' }}>
              No products found in this category.
            </div>
          )}
        </div>
      </section>

      {/* ═══════════════ LIGHTBOX PREVIEW MODAL ═══════════════ */}
      <AnimatePresence>
        {previewProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProduct(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1000,
              background: 'rgba(0,0,0,0.88)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: '#0c0c0c',
                border: '1px solid rgba(212,184,106,0.3)',
                borderRadius: '16px',
                maxWidth: '900px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                boxShadow: '0 25px 60px rgba(0,0,0,0.8), 0 0 40px rgba(212,184,106,0.15)',
                position: 'relative'
              }}
            >
              {/* Close button */}
              <button
                onClick={() => setPreviewProduct(null)}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(0,0,0,0.6)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 10,
                  transition: 'background 0.2s ease',
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#d4b86a'}
                onMouseOut={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.6)'}
              >
                <X size={18} />
              </button>

              {/* Full Image in Golden Surround */}
              <div style={{
                background: '#000000',
                borderBottom: '2px solid rgba(212,184,106,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                maxHeight: '520px',
                overflow: 'hidden'
              }}>
                <img
                  src={previewProduct.img}
                  alt={previewProduct.name}
                  style={{
                    width: '100%',
                    maxHeight: '520px',
                    objectFit: 'contain',
                    display: 'block'
                  }}
                />
              </div>

              {/* Modal Details */}
              <div style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                  <span style={{
                    padding: '0.25rem 0.75rem',
                    borderRadius: '100px',
                    background: 'rgba(212,184,106,0.15)',
                    border: '1px solid rgba(212,184,106,0.4)',
                    color: '#d4b86a',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    {previewProduct.category}
                  </span>
                  {previewProduct.badge && (
                    <span style={{
                      padding: '0.25rem 0.75rem',
                      borderRadius: '100px',
                      background: '#d4b86a',
                      color: '#050505',
                      fontSize: '0.75rem',
                      fontWeight: 700
                    }}>
                      {previewProduct.badge}
                    </span>
                  )}
                </div>

                <h2 style={{ fontSize: '1.65rem', marginBottom: '0.75rem', color: '#ffffff' }}>
                  {previewProduct.name}
                </h2>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  {previewProduct.desc}
                </p>

                {/* Features */}
                <h4 style={{ fontSize: '0.9rem', color: '#d4b86a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
                  Specifications & Highlights
                </h4>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '0.6rem',
                  marginBottom: '2rem'
                }}>
                  {previewProduct.features.map((f, fi) => (
                    <div key={fi} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      padding: '0.65rem 0.85rem',
                      borderRadius: '8px',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      fontSize: '0.85rem',
                      color: 'rgba(255,255,255,0.85)'
                    }}>
                      <Check size={14} color="#d4b86a" strokeWidth={3} style={{ flexShrink: 0 }} />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => setPreviewProduct(null)}
                    style={{
                      padding: '0.75rem 1.5rem',
                      borderRadius: '8px',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      color: '#ffffff',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    Close Preview
                  </button>
                  <Link
                    to={`/contact?service=${encodeURIComponent(previewProduct.category)}&product=${encodeURIComponent(previewProduct.name)}#contact-form-section`}
                    className="btn-primary"
                    style={{
                      padding: '0.75rem 1.75rem',
                      fontSize: '0.9rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    Request Quote for this Product <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
