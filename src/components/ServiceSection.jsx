import { motion } from 'framer-motion';

export default function ServiceSection({ 
  id,
  subtitle, 
  title, 
  description, 
  imageSrc, 
  children,
  actions,
  reverse = false 
}) {
  return (
    <section id={id} style={{ 
      padding: '5rem 0',
      borderTop: '1px solid rgba(255,255,255,0.05)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          gap: '4rem',
          alignItems: 'center'
        }}>
          {/* Image Column inside Architectural Golden Frame */}
          <motion.div
            initial={{ opacity: 0, x: reverse ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true, margin: '-100px' }}
            style={{ 
              order: reverse ? 2 : 1,
              height: '700px',
              position: 'relative'
            }}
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
                  backgroundImage: `url(${imageSrc})`,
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

          {/* Content Column */}
          <div style={{ order: reverse ? 1 : 2 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#d4b86a',
                marginBottom: '1rem'
              }}>
                {subtitle}
              </div>
              <h2 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.5rem, 4vw, 3.5rem)',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '1.5rem',
                lineHeight: 1.1
              }}>
                {title}
              </h2>
              <p style={{
                color: '#e0e0e0',
                fontSize: '1.1rem',
                lineHeight: 1.6,
                marginBottom: '3rem',
                maxWidth: '600px'
              }}>
                {description}
              </p>
            </motion.div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1.25rem'
            }}>
              {children}
            </div>

            {actions && (
              <div style={{
                display: 'flex',
                gap: '1rem',
                marginTop: '2.2rem',
                flexWrap: 'wrap',
                alignItems: 'center'
              }}>
                {actions}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
