import { motion } from 'framer-motion';
import { Award, Users, Calendar, Target, Eye, MapPin, Phone, Mail, ArrowRight, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }
});

export default function About() {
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
          backgroundImage: 'url(/images/Personal2.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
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
                Est. November 21, 2016 • Kasoa Jei-River, Ghana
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
              About <span style={{ color: '#d4b86a' }}>DC Aluminum Ventures</span>
            </motion.h1>

            <motion.p {...fadeUp(0.2)} style={{
              color: 'rgba(255, 255, 255, 0.74)',
              fontSize: 'clamp(1rem, 1.2vw, 1.2rem)',
              lineHeight: 1.75,
              marginBottom: '2.5rem',
              maxWidth: '620px',
            }}>
              Founded by Charles Donkor Kwame, DC Aluminum Ventures brings over 16 years of hands-on mastery to architectural aluminum and glazing across Ghana — driven by a dedicated team of 12 skilled professionals.
            </motion.p>

            <motion.div {...fadeUp(0.3)} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/products" className="btn-primary" style={{ padding: '0.9rem 2.1rem', fontSize: '0.98rem', borderRadius: '6px', fontWeight: 600 }}>
                Explore Our Work <ArrowRight size={18} />
              </Link>
              <Link to="/contact#contact-form-section" className="btn-outline" style={{ padding: '0.9rem 2.1rem', fontSize: '0.98rem', borderRadius: '6px', borderColor: 'rgba(212, 184, 106, 0.4)', background: 'rgba(15,15,18,0.6)', backdropFilter: 'blur(10px)' }}>
                Request a Consultation
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Floating Gold-Bordered Milestone Cards */}
          <div className="hero-cards-wrapper">
            {[
              {
                icon: <Calendar size={22} />,
                title: '16+ Years Experience',
                desc: 'Over a decade and a half of hands-on fabrication, structural glazing, and precision installation.',
                delay: 0.2,
              },
              {
                icon: <Users size={22} />,
                title: '12 Dedicated Specialists',
                desc: 'Master fabricators, glaziers, and site engineers working together on every residential and commercial project.',
                delay: 0.35,
              },
              {
                icon: <Award size={22} />,
                title: 'Founded Nov 21, 2016',
                desc: 'Trusted across Ghana for certified Maxwell & Alumax aluminum systems and lasting craftsmanship.',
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

      {/* ═══════ MISSION, VISION & GOLDEN-FRAME SHOWCASE ═══════ */}
      <section className="section-padding" style={{ padding: '7.5rem 0', background: '#0a0a0a', borderTop: '1px solid rgba(212, 184, 106, 0.3)' }}>
        <div className="container">
          <div className="story-split-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '5rem', alignItems: 'center' }}>
            {/* Left: Overlapping Golden-Framed Photos (Matches Home Page) */}
            <div className="story-images-container" style={{ position: 'relative', height: '580px' }}>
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
                    filter: 'grayscale(12%) contrast(1.05)',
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

            {/* Right: Mission & Vision */}
            <div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em',
                color: '#d4b86a', textTransform: 'uppercase', marginBottom: '1.5rem'
              }}>
                <div style={{ width: '30px', height: '1px', background: '#d4b86a' }} />
                OUR PURPOSE
              </div>

              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)',
                lineHeight: 1.1,
                marginBottom: '2rem',
                color: '#ffffff'
              }}>
                Precision engineering with a <span style={{ color: '#d4b86a' }}>promise of confidence</span>
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.25rem' }}>
                <div className="glass-panel" style={{ padding: '1.75rem', border: '1.5px solid rgba(212, 184, 106, 0.55)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{
                      width: '40px', height: '40px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: 'rgba(212, 184, 106, 0.12)',
                      border: '1px solid rgba(212, 184, 106, 0.4)',
                      color: '#d4b86a',
                      borderRadius: '8px',
                    }}><Target size={20} /></div>
                    <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Our Mission</h3>
                  </div>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.98rem', lineHeight: 1.7, margin: 0 }}>
                    To provide exceptional aluminum solutions with unparalleled quality and customer satisfaction across every residential and commercial project.
                  </p>
                </div>

                <div className="glass-panel" style={{ padding: '1.75rem', border: '1.5px solid rgba(212, 184, 106, 0.55)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{
                      width: '40px', height: '40px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: 'rgba(212, 184, 106, 0.12)',
                      border: '1px solid rgba(212, 184, 106, 0.3)',
                      color: '#e8d48b',
                      borderRadius: '8px',
                    }}><Eye size={20} /></div>
                    <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Our Vision</h3>
                  </div>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.98rem', lineHeight: 1.7, margin: 0 }}>
                    To be a leading aluminum works provider, expanding our reach through multiple branches and establishing a strong presence across the nation.
                  </p>
                </div>
              </div>

              <div style={{ borderLeft: '2px solid #d4b86a', paddingLeft: '1.5rem' }}>
                <p style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.2rem',
                  fontStyle: 'italic',
                  color: '#ffffff',
                  lineHeight: 1.6,
                  margin: 0
                }}>
                  "We don't just install aluminum — we install confidence."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ LOCATION & NATIONWIDE REACH ═══════ */}
      <section id="location" className="section-padding" style={{
        padding: '7rem 0',
        background: '#050505',
        borderTop: '1px solid rgba(212, 184, 106, 0.3)',
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', letterSpacing: '0.15em', color: '#d4b86a', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.8rem' }}>
              <div style={{ width: '25px', height: '1px', background: '#d4b86a' }} /> OUR LOCATION & COVERAGE <div style={{ width: '25px', height: '1px', background: '#d4b86a' }} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)', fontWeight: 700, color: '#ffffff', margin: 0 }}>
              Based in <span style={{ color: '#d4b86a' }}>Kasoa Jei-River</span>, Serving All of Ghana
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.68)', maxWidth: '660px', margin: '1rem auto 0', fontSize: '1.02rem', lineHeight: 1.7 }}>
              Operating from Kasoa Jei-River with mobile fabrication and certified installation teams, we deliver turnkey aluminum works to clients across every region of Ghana.
            </p>
          </div>

          <div className="responsive-stats-grid">
            <div className="glass-panel" style={{ padding: '2.2rem 2rem', border: '1.5px solid rgba(212, 184, 106, 0.55)' }}>
              <div style={{
                width: '46px', height: '46px', borderRadius: '10px',
                background: 'rgba(212, 184, 106, 0.12)', border: '1px solid rgba(212, 184, 106, 0.4)',
                color: '#d4b86a', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem'
              }}>
                <MapPin size={22} />
              </div>
              <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#d4b86a', fontWeight: 700, marginBottom: '0.4rem' }}>
                Operations Hub
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.6rem', color: '#ffffff' }}>Kasoa Jei-River, Ghana</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', lineHeight: 1.65, margin: 0 }}>
                Our workshop and project coordination hub at Kasoa Jei-River, serving residential estates, commercial facades, and institutions.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '2.2rem 2rem', border: '1.5px solid rgba(212, 184, 106, 0.55)' }}>
              <div style={{
                width: '46px', height: '46px', borderRadius: '10px',
                background: 'rgba(212, 184, 106, 0.12)', border: '1px solid rgba(212, 184, 106, 0.4)',
                color: '#d4b86a', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem'
              }}>
                <Compass size={22} />
              </div>
              <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#d4b86a', fontWeight: 700, marginBottom: '0.4rem' }}>
                Service Territory
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.6rem', color: '#ffffff' }}>All 16 Regions Nationwide</h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', lineHeight: 1.65, margin: 0 }}>
                Dedicated on-site measurement, delivery logistics, and scaffolding-certified installation teams deployed across all 16 regions of Ghana.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '2.2rem 2rem', border: '1.5px solid rgba(212, 184, 106, 0.55)' }}>
              <div style={{
                width: '46px', height: '46px', borderRadius: '10px',
                background: 'rgba(212, 184, 106, 0.12)', border: '1px solid rgba(212, 184, 106, 0.3)',
                color: '#d4b86a', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem'
              }}>
                <Phone size={22} />
              </div>
              <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#d4b86a', fontWeight: 700, marginBottom: '0.4rem' }}>
                Direct Dispatch & Inquiries
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.6rem', color: '#ffffff' }}>Book an On-Site Visit</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', color: 'var(--color-text-secondary)', fontSize: '0.92rem' }}>
                <a href="tel:+233245637049" style={{ color: '#e8d48b', fontWeight: 600 }}>024 563 7049</a>
                <a href="mailto:sales@dcaluminumventures.com" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-text-secondary)' }}>
                  <Mail size={14} color="#d4b86a" /> sales@dcaluminumventures.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ CORE VALUES ═══════ */}
      <section className="section-padding" style={{ padding: '7rem 0', background: '#0a0a0a', borderTop: '1px solid rgba(212, 184, 106, 0.3)', position: 'relative' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', letterSpacing: '0.15em', color: '#d4b86a', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.8rem' }}>
              <div style={{ width: '25px', height: '1px', background: '#d4b86a' }} /> WHAT WE STAND FOR <div style={{ width: '25px', height: '1px', background: '#d4b86a' }} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)', fontWeight: 700, color: '#ffffff', margin: 0 }}>
              Our Core <span style={{ color: '#d4b86a' }}>Values</span>
            </h2>
          </div>

          <div className="responsive-values-grid">
            {[
              { title: 'Quality', desc: 'Excellence in every frame we build.' },
              { title: 'Integrity', desc: 'Honest and transparent practices.' },
              { title: 'Customer Focus', desc: 'Your satisfaction is our priority.' },
              { title: 'Innovation', desc: 'Constantly improving our craft.' },
              { title: 'Teamwork', desc: '12 professionals working as one.' }
            ].map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="glass-panel"
                style={{
                  padding: '2rem 1.5rem',
                  textAlign: 'center',
                  border: '1.5px solid rgba(212, 184, 106, 0.55)',
                }}
              >
                <div style={{
                  width: '40px', height: '40px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #c9a84c, #e8d48b)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1.25rem',
                  fontWeight: 800, fontSize: '0.9rem', color: '#050505'
                }}>
                  {i + 1}
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: '#ffffff' }}>{val.title}</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0 }}>{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
