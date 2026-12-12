import { motion } from 'framer-motion';
import { Leaf, Sun, Droplets, Recycle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }
});

export default function Sustainability() {
  return (
    <div style={{ background: '#050505', color: '#ffffff' }}>
      {/* ═══════ HERO (Matched to Home Page Aesthetic) ═══════ */}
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
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/P1_luxury.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          zIndex: 0,
        }} />

        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, #050505 0%, #050505 34%, rgba(5,5,5,0.88) 52%, rgba(5,5,5,0.25) 78%, rgba(5,5,5,0.5) 100%)',
          zIndex: 1,
        }} />

        <div className="container responsive-hero-grid" style={{ position: 'relative', zIndex: 2 }}>
          {/* Left Column */}
          <div style={{ paddingRight: 'clamp(0rem, 2vw, 2.5rem)' }}>
            <motion.div {...fadeUp(0)}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.45rem 1.15rem',
                borderRadius: '100px',
                border: '1px solid rgba(212, 184, 106, 0.35)',
                background: 'rgba(212, 184, 106, 0.06)',
                fontSize: '0.78rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#d4b86a',
                marginBottom: '2rem'
              }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#d4b86a' }} />
                Circular Aluminum Craftsmanship
              </div>
            </motion.div>

            <motion.h1 {...fadeUp(0.1)} style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.4rem, 4.8vw, 4.6rem)',
              lineHeight: 1.08,
              fontWeight: 700,
              marginBottom: '1.5rem',
              color: '#ffffff',
              letterSpacing: '-0.02em',
            }}>
              Commitment to the <span style={{ color: '#d4b86a' }}>Environment</span>
            </motion.h1>

            <motion.p {...fadeUp(0.2)} style={{
              color: 'rgba(255, 255, 255, 0.74)',
              fontSize: 'clamp(1rem, 1.2vw, 1.2rem)',
              lineHeight: 1.75,
              marginBottom: '2.5rem',
              maxWidth: '620px',
            }}>
              Aluminum is infinitely recyclable without losing structural integrity. We pair durable architectural extrusions with disciplined workshop recycling to minimize ecological impact across Ghana.
            </motion.p>

            <motion.div {...fadeUp(0.3)} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/products" className="btn-primary" style={{ padding: '0.9rem 2.1rem', fontSize: '0.98rem', borderRadius: '6px', fontWeight: 600 }}>
                Explore Sustainable Systems <ArrowRight size={18} />
              </Link>
              <Link to="/contact#contact-form-section" className="btn-outline" style={{ padding: '0.9rem 2.1rem', fontSize: '0.98rem', borderRadius: '6px', borderColor: 'rgba(212, 184, 106, 0.4)', background: 'rgba(15,15,18,0.6)', backdropFilter: 'blur(10px)' }}>
                Request a Quote
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Floating Gold-Bordered Impact Cards */}
          <div className="hero-cards-wrapper">
            {[
              {
                icon: <Recycle size={22} />,
                title: '95% Energy Saved',
                desc: 'Recycling aluminum requires only 5% of the energy needed to refine primary metal.',
                delay: 0.2,
              },
              {
                icon: <Sun size={22} />,
                title: '100% Recyclable Material',
                desc: 'Every offcut and profile can be melted and reused indefinitely with zero quality loss.',
                delay: 0.35,
              },
              {
                icon: <Droplets size={22} />,
                title: 'Zero Harmful Waste',
                desc: 'Clean dry-cut fabrication and strict scrap collection keep workshop waste out of landfills.',
                delay: 0.5,
              },
            ].map((card) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: 35 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: card.delay, duration: 0.6 }}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                  borderColor: 'rgba(212, 184, 106, 0.65)',
                  boxShadow: '0 25px 55px rgba(0,0,0,0.75), 0 0 30px rgba(212,184,106,0.18)'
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
                <div style={{ width: '40px', height: '40px', background: 'rgba(212, 184, 106, 0.12)', color: '#d4b86a', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', border: '1px solid rgba(212, 184, 106, 0.25)' }}>
                  {card.icon}
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', color: '#ffffff', marginBottom: '0.45rem', fontWeight: 700 }}>{card.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.86rem', lineHeight: 1.55, margin: 0 }}>{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ SUSTAINABLE PRACTICES (Matched to Home ServiceSection Layout) ═══════ */}
      <section className="section-padding" style={{ padding: '7.5rem 0', background: '#0a0a0a', borderTop: '1px solid rgba(212, 184, 106, 0.3)' }}>
        <div className="container">
          <div className="responsive-split-grid">
            {/* Left: Golden-Framed Architectural Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true, margin: '-100px' }}
              style={{ height: 'clamp(340px, 48vh, 620px)', position: 'relative' }}
            >
              <div className="golden-frame-wrapper" style={{ height: '100%' }}>
                <div className="gold-corner gold-corner-tl" />
                <div className="gold-corner gold-corner-tr" />
                <div className="gold-corner gold-corner-bl" />
                <div className="gold-corner gold-corner-br" />
                <div className="golden-frame-inner">
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'url(/images/P2.jpeg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }} />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)',
                  }} />
                </div>
              </div>
            </motion.div>

            {/* Right: Practices Grid */}
            <div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em',
                color: '#d4b86a', textTransform: 'uppercase', marginBottom: '1.25rem'
              }}>
                <div style={{ width: '30px', height: '1px', background: '#d4b86a' }} />
                OUR PRACTICES
              </div>

              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.2rem, 3.8vw, 3.3rem)',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '1.25rem',
                lineHeight: 1.1
              }}>
                How We Stay <span style={{ color: '#d4b86a' }}>Responsible</span>
              </h2>

              <p style={{
                color: '#e0e0e0',
                fontSize: '1.02rem',
                lineHeight: 1.65,
                marginBottom: '2.25rem',
                maxWidth: '600px'
              }}>
                From precision BOQ cutting that minimizes offcuts to solar-reflective glazing that lowers building cooling demand in Ghana's tropical climate, sustainability is engineered into every stage.
              </p>

              <div className="responsive-cards-2col">
                {[
                  { title: 'Scrap Recycling', desc: 'All aluminum offcuts and scrap from our workshop are collected and sent for recycling, keeping them out of landfills.' },
                  { title: 'Responsible Sourcing', desc: 'We partner with certified suppliers who share our commitment to environmentally responsible manufacturing.' },
                  { title: 'Waste Reduction', desc: 'Precision mitering and careful BOQ planning minimize material waste on every single project.' },
                  { title: 'Durable Products', desc: 'Our installations are built to last decades — reducing replacements and improving indoor thermal efficiency.' }
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    viewport={{ once: true, margin: '-50px' }}
                    whileHover={{ y: -4, borderColor: 'rgba(232, 212, 139, 0.85)' }}
                    className="glass-panel"
                    style={{
                      display: 'flex',
                      gap: '1.1rem',
                      padding: '1.4rem',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1.5px solid rgba(212, 184, 106, 0.52)',
                    }}
                  >
                    <div style={{
                      minWidth: '38px', height: '38px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: 'rgba(212, 184, 106, 0.12)',
                      border: '1px solid rgba(212, 184, 106, 0.3)',
                      color: '#d4b86a',
                      borderRadius: '6px',
                      fontWeight: 800,
                      fontSize: '0.82rem',
                      flexShrink: 0,
                    }}>{String(i + 1).padStart(2, '0')}</div>
                    <div>
                      <h4 style={{ fontFamily: 'var(--font-primary)', fontSize: '1.02rem', fontWeight: 600, color: '#ffffff', marginBottom: '0.35rem', letterSpacing: 0 }}>
                        {item.title}
                      </h4>
                      <p style={{ color: '#a0a0a0', fontSize: '0.84rem', lineHeight: 1.6, margin: 0 }}>
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ COMMITMENT BANNER (Gold-Bordered Container Matching Home CTA) ═══════ */}
      <section className="section-padding" style={{
        padding: '6.5rem 0 7.5rem',
        background: '#050505',
        borderTop: '1px solid rgba(212, 184, 106, 0.3)',
      }}>
        <div className="container">
          <div style={{
            padding: 'clamp(3.2rem, 5vw, 4.5rem) clamp(1.75rem, 4vw, 3.5rem)',
            textAlign: 'center',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(212,184,106,0.08) 0%, rgba(255,255,255,0.02) 100%)',
            border: '1.5px solid rgba(212, 184, 106, 0.6)',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 25px 60px rgba(0,0,0,0.7), 0 0 40px rgba(212,184,106,0.08)',
          }}>
            <div style={{
              position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)',
              width: '400px', height: '200px',
              background: 'radial-gradient(ellipse, var(--color-accent-glow) 0%, transparent 70%)',
              filter: 'blur(30px)', pointerEvents: 'none'
            }} />
            <Leaf size={38} color="#d4b86a" style={{ margin: '0 auto 1.25rem' }} />
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 3.8vw, 3rem)', marginBottom: '1rem', color: '#ffffff' }}>
              Building a Sustainable <span style={{ color: '#d4b86a' }}>Future</span>
            </h2>
            <p style={{
              color: 'var(--color-text-secondary)',
              maxWidth: '580px',
              margin: '0 auto 2.25rem',
              fontSize: '1.05rem',
              lineHeight: 1.7
            }}>
              Every project we complete is a step towards enduring architecture and lower environmental impact — combining world-class aluminum craftsmanship with responsible material stewardship.
            </p>
            <Link to="/contact#contact-form-section" className="btn-primary" style={{ padding: '0.85rem 2.25rem', fontSize: '0.95rem' }}>
              Plan Your Project With Us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
