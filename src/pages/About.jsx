import { motion } from 'framer-motion';
import { Award, Users, Calendar, Target, Eye, Heart } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }
});

export default function About() {
  return (
    <div style={{ paddingTop: '6rem' }}>
      {/* Hero */}
      <section style={{
        position: 'relative',
        minHeight: '48vh',
        display: 'flex',
        alignItems: 'center',
        padding: '7rem 0 5rem',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(/images/Personal3.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.2)',
          zIndex: -2
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(6,6,11,0.95) 0%, rgba(6,6,11,0.7) 100%)',
          zIndex: -1
        }} />
        <div className="container">
          <motion.div {...fadeUp(0)}>
            <span className="section-label"><Award size={14} /> Est. November 21, 2016</span>
          </motion.div>
          <motion.h1 {...fadeUp(0.1)} style={{ fontSize: 'clamp(2.8rem, 4.5vw, 4.2rem)', marginBottom: '1.2rem', lineHeight: 1.1 }}>
            About <span className="text-gradient">DC Aluminum Ventures</span>
          </motion.h1>
          <motion.p {...fadeUp(0.2)} style={{
            color: 'var(--color-text-secondary)',
            fontSize: 'clamp(1.05rem, 1.2vw, 1.25rem)',
            maxWidth: '800px',
            lineHeight: 1.8
          }}>
            Founded by Charles Donkor Kwame, we bring over 16 years of hands-on expertise to the aluminum industry with a team of 12 dedicated professionals.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '0', marginTop: '-2.5rem', position: 'relative', zIndex: 2 }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
          }}>
            <StatCard number="16+" label="Years of Experience" icon={<Calendar size={20} />} />
            <StatCard number="12" label="Dedicated Employees" icon={<Users size={20} />} />
            <StatCard number="2016" label="Year Established" icon={<Award size={20} />} />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
            <div>
              <motion.div {...fadeUp(0)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <div style={{
                    width: '44px', height: '44px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'var(--color-accent-soft)',
                    color: 'var(--color-accent)',
                    borderRadius: 'var(--radius-md)',
                  }}><Target size={22} /></div>
                  <h2 style={{ margin: 0 }}>Our Mission</h2>
                </div>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.05rem', lineHeight: 1.8, marginBottom: '3rem' }}>
                  To provide exceptional aluminum solutions with unparalleled quality and customer satisfaction.
                </p>
              </motion.div>

              <motion.div {...fadeUp(0.15)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                  <div style={{
                    width: '44px', height: '44px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'rgba(245,158,11,0.1)',
                    color: 'var(--color-accent-secondary)',
                    borderRadius: 'var(--radius-md)',
                  }}><Eye size={22} /></div>
                  <h2 style={{ margin: 0 }}>Our Vision</h2>
                </div>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.05rem', lineHeight: 1.8 }}>
                  To be a leading aluminum works provider, expanding our reach through multiple branches and establishing a strong presence across the nation.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                height: '100%',
                minHeight: '450px',
                backgroundImage: 'url(/images/Personal2.jpeg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                borderRadius: 'var(--radius-xl)',
                border: '1px solid var(--color-border)',
              }}
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding" style={{ background: 'var(--color-bg-secondary)' }}>
        <div style={{
          position: 'absolute', left: 0, right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--color-accent-glow), transparent)'
        }} />
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="section-label"><Heart size={14} /> What We Stand For</span>
            <h2>Our Core <span className="text-gradient">Values</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1.25rem' }}>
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
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass-panel"
                style={{ padding: '2rem 1.5rem', textAlign: 'center' }}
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
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{val.title}</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>{val.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({ number, label, icon }) {
  return (
    <div style={{
      background: 'var(--color-bg-tertiary)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-lg)',
      padding: '2rem',
      textAlign: 'center',
      backdropFilter: 'blur(20px)',
    }}>
      <div style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--color-accent)', marginBottom: '0.75rem'
      }}>{icon}</div>
      <div style={{
        fontFamily: 'var(--font-heading)',
        fontSize: '2.25rem',
        fontWeight: 800,
        background: 'linear-gradient(135deg, var(--color-accent), #e8d48b)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}>{number}</div>
      <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.25rem' }}>{label}</div>
    </div>
  );
}
