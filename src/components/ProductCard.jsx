import { motion } from 'framer-motion';

export default function ProductCard({ icon, title, description, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{
        y: -4,
        borderColor: 'rgba(232, 212, 139, 0.85)',
        background: 'rgba(255, 255, 255, 0.04)',
        boxShadow: '0 12px 30px rgba(0,0,0,0.5), 0 0 24px rgba(212, 184, 106, 0.18)'
      }}
      className="glass-panel"
      style={{
        display: 'flex',
        gap: '1.25rem',
        padding: '1.5rem',
        borderRadius: '8px',
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1.5px solid rgba(212, 184, 106, 0.52)',
        transition: 'all 0.25s ease',
      }}
    >
      <div style={{
        width: '40px',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(212, 184, 106, 0.1)',
        color: '#d4b86a',
        borderRadius: '6px',
        flexShrink: 0,
      }}>
        {icon}
      </div>
      <div>
        <h4 style={{
          fontFamily: 'var(--font-primary)',
          fontSize: '1.05rem',
          fontWeight: 600,
          color: '#ffffff',
          marginBottom: '0.35rem',
          letterSpacing: 0,
        }}>
          {title}
        </h4>
        <p style={{
          color: '#a0a0a0',
          fontSize: '0.85rem',
          lineHeight: 1.6,
          margin: 0,
        }}>
          {description}
        </p>
      </div>
    </motion.div>
  );
}
