import { motion } from 'framer-motion';
import { Leaf, Sun, Droplets, Recycle, TreePine } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }
});

export default function Sustainability() {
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
          background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(6,6,11,1) 60%)',
          zIndex: -1
        }} />
        <div className="container">
          <motion.div {...fadeUp(0)}>
            <span className="section-label" style={{ borderColor: 'rgba(16,185,129,0.2)', background: 'rgba(16,185,129,0.1)', color: '#10b981' }}>
              <Leaf size={14} /> Sustainability
            </span>
          </motion.div>
          <motion.h1 {...fadeUp(0.1)} style={{ fontSize: 'clamp(2.8rem, 4.5vw, 4.2rem)', marginBottom: '1.2rem', lineHeight: 1.1 }}>
            Commitment to the{' '}
            <span style={{
              background: 'linear-gradient(135deg, #10b981 0%, #34d399 50%, #6ee7b7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Environment</span>
          </motion.h1>
          <motion.p {...fadeUp(0.2)} style={{
            color: 'var(--color-text-secondary)',
            fontSize: 'clamp(1.05rem, 1.2vw, 1.25rem)',
            maxWidth: '800px',
            lineHeight: 1.8
          }}>
            Aluminum is infinitely recyclable. We leverage this unique property to minimize our ecological footprint and build a circular economy.
          </motion.p>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            <ImpactCard
              icon={<Recycle size={28} />}
              stat="95%"
              title="Energy Saved"
              desc="Recycling aluminum requires only 5% of the energy used to produce primary aluminum."
              color="#10b981"
              index={0}
            />
            <ImpactCard
              icon={<Sun size={28} />}
              stat="100%"
              title="Recyclable Material"
              desc="Every piece of aluminum we use is fully recyclable, creating zero material waste."
              color="#f59e0b"
              index={1}
            />
            <ImpactCard
              icon={<Droplets size={28} />}
              stat="Zero"
              title="Harmful Waste"
              desc="We carefully manage all byproducts to ensure nothing harmful enters the environment."
              color="#c9a84c"
              index={2}
            />
          </div>
        </div>
      </section>

      {/* Practices */}
      <section className="section-padding" style={{ background: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="section-label" style={{ borderColor: 'rgba(16,185,129,0.2)', background: 'rgba(16,185,129,0.1)', color: '#10b981' }}>
              <TreePine size={14} /> Our Practices
            </span>
            <h2>How We Stay <span style={{
              background: 'linear-gradient(135deg, #10b981, #34d399)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Green</span></h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {[
              { title: 'Scrap Recycling', desc: 'All aluminum offcuts and scrap from our workshop are collected and sent for recycling, keeping them out of landfills.' },
              { title: 'Responsible Sourcing', desc: 'We partner with suppliers who share our commitment to environmentally responsible manufacturing.' },
              { title: 'Waste Reduction', desc: 'Precision cutting and careful planning minimize material waste on every single project.' },
              { title: 'Durable Products', desc: 'Our aluminum installations are built to last decades — reducing the need for replacements and the resources that entails.' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass-panel"
                style={{ padding: '2rem', display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}
              >
                <div style={{
                  minWidth: '40px', height: '40px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(16,185,129,0.1)',
                  color: '#10b981',
                  borderRadius: 'var(--radius-sm)',
                  fontWeight: 800,
                  fontSize: '0.85rem'
                }}>{String(i + 1).padStart(2, '0')}</div>
                <div>
                  <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{item.title}</h3>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment Banner */}
      <section className="section-padding">
        <div className="container">
          <motion.div
            whileHover={{ scale: 1.01 }}
            style={{
              padding: '4rem 3rem',
              textAlign: 'center',
              borderRadius: 'var(--radius-xl)',
              background: 'linear-gradient(135deg, rgba(16,185,129,0.08) 0%, rgba(52,211,153,0.04) 100%)',
              border: '1px solid rgba(16,185,129,0.15)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div style={{
              position: 'absolute', top: '-60px', left: '50%', transform: 'translateX(-50%)',
              width: '400px', height: '200px',
              background: 'radial-gradient(ellipse, rgba(16,185,129,0.15) 0%, transparent 70%)',
              filter: 'blur(30px)', pointerEvents: 'none'
            }} />
            <Leaf size={40} color="#10b981" style={{ margin: '0 auto 1.5rem' }} />
            <h2 style={{ marginBottom: '1rem' }}>Building a Greener Future</h2>
            <p style={{
              color: 'var(--color-text-secondary)',
              maxWidth: '500px',
              margin: '0 auto',
              fontSize: '1.05rem'
            }}>
              Every project we complete is a step towards a more sustainable world. We are committed to continuously reducing our environmental impact while delivering world-class aluminum craftsmanship.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ImpactCard({ icon, stat, title, desc, color, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15 }}
      whileHover={{ y: -6 }}
      className="glass-panel"
      style={{ padding: '2.5rem', position: 'relative', overflow: 'hidden' }}
    >
      <div style={{
        position: 'absolute', top: '-20px', right: '-20px',
        width: '100px', height: '100px',
        background: `radial-gradient(circle, ${color}15 0%, transparent 70%)`,
        pointerEvents: 'none'
      }} />
      <div style={{
        width: '52px', height: '52px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: `${color}15`,
        color: color,
        borderRadius: 'var(--radius-md)',
        marginBottom: '1.25rem'
      }}>{icon}</div>
      <div style={{
        fontFamily: 'var(--font-heading)',
        fontSize: '2.5rem',
        fontWeight: 800,
        color: color,
        marginBottom: '0.25rem'
      }}>{stat}</div>
      <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{title}</h3>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{desc}</p>
    </motion.div>
  );
}
