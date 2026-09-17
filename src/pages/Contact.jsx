import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CreditCard, Banknote, Smartphone, ArrowDown, Building, Layers, Box, CheckCircle2, RotateCcw } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }
});

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [focusedField, setFocusedField] = useState(null);
  const [selectedService, setSelectedService] = useState('Doors & Windows');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [quoteRef, setQuoteRef] = useState('');

  // Handle incoming query parameters (e.g., /contact?service=Structural%20Glazing&product=Curtain%20Walls)
  useEffect(() => {
    const serviceParam = searchParams.get('service');
    const productParam = searchParams.get('product');

    if (serviceParam) {
      const decoded = decodeURIComponent(serviceParam).trim();
      const matched = ['Doors & Windows', 'Structural Glazing', 'Specialty Works', 'Real Estate & Autos'].find(
        s => s.toLowerCase() === decoded.toLowerCase() ||
             (decoded.toLowerCase().includes('door') && s.includes('Doors')) ||
             (decoded.toLowerCase().includes('glaz') && s.includes('Glazing')) ||
             (decoded.toLowerCase().includes('special') && s.includes('Specialty')) ||
             (decoded.toLowerCase().includes('estate') && s.includes('Estate'))
      );
      if (matched) {
        setSelectedService(matched);
      }
    }

    if (productParam) {
      const decodedProd = decodeURIComponent(productParam).trim();
      setFormData(prev => ({
        ...prev,
        message: prev.message ? prev.message : `Hello, I would like to request a quotation and specifications for ${decodedProd}.`
      }));
    }
  }, [searchParams]);

  const handleServiceSelectAndScroll = (serviceName) => {
    setSelectedService(serviceName);
    const formSection = document.getElementById('contact-form-section');
    if (formSection) {
      const yOffset = -85;
      const y = formSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newRef = 'DC-' + Math.floor(1000 + Math.random() * 9000);
    setQuoteRef(newRef);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  const whatsappMessage = encodeURIComponent(
    `*Quote Request (${quoteRef || 'DC-Quote'})*\n` +
    `Name: ${formData.firstName} ${formData.lastName}\n` +
    `Phone: ${formData.phone}\n` +
    `Email: ${formData.email}\n` +
    `Service Category: ${selectedService}\n` +
    `Project Requirements: ${formData.message || 'Standard quote request'}`
  );
  const whatsappUrl = `https://wa.me/233271058741?text=${whatsappMessage}`;

  return (
    <div style={{ background: '#050505', color: '#ffffff' }}>
      {/* ─── Hero Section: Dedicated Contact & Quotation Experience ─── */}
      <section style={{
        minHeight: '85vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        paddingTop: '90px',
        paddingBottom: '4rem',
        overflow: 'hidden',
        background: '#050505',
      }}>
        {/* Full-Bleed Architectural Facade Window Background */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/luxury_facade_window.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
          zIndex: 0,
        }} />

        {/* Smooth Vignette / Gradient Overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, #050505 0%, #050505 40%, rgba(5,5,5,0.92) 58%, rgba(5,5,5,0.3) 80%, rgba(5,5,5,0.55) 100%)',
          zIndex: 1,
        }} />

        <div style={{
          width: '100%',
          maxWidth: '1750px',
          margin: '0 auto',
          padding: '0 clamp(2rem, 5vw, 5.5rem)',
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: 'clamp(2.5rem, 5vw, 5.5rem)',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
        }}>
          {/* Left Column: Contact Header & Quick Callouts */}
          <div style={{ paddingRight: 'clamp(1rem, 3vw, 2.5rem)' }}>
            <motion.div {...fadeUp(0)}>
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
                marginBottom: '1.75rem'
              }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#d4b86a' }} />
                Get in Touch & Request a Quote
              </div>
            </motion.div>

            <motion.h1 {...fadeUp(0.1)} style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.6rem, 4.4vw, 4.2rem)',
              lineHeight: 1.1,
              fontWeight: 700,
              marginBottom: '1.5rem',
              color: '#ffffff',
              letterSpacing: '-0.02em',
            }}>
              Let's build your vision with <span style={{ color: '#d4b86a' }}>precision aluminum.</span>
            </motion.h1>

            <motion.p {...fadeUp(0.2)} style={{
              color: 'rgba(255, 255, 255, 0.75)',
              fontSize: 'clamp(1.05rem, 1.2vw, 1.18rem)',
              lineHeight: 1.75,
              marginBottom: '2.5rem',
              maxWidth: '620px',
            }}>
              Whether you require certified structural glazing for commercial facades, custom sliding doors and windows for residential villas, or bespoke metalcraft and pulpits, our 12 specialists are ready to deliver across all 16 regions of Ghana.
            </motion.p>

            <motion.div {...fadeUp(0.3)} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a
                href="#contact-form-section"
                className="btn-primary"
                style={{ padding: '0.85rem 1.8rem', fontSize: '0.95rem', borderRadius: '6px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}
              >
                Request a Free Quote <ArrowDown size={16} />
              </a>
              <a
                href="tel:+233245637049"
                className="btn-outline"
                style={{ padding: '0.85rem 1.6rem', gap: '0.6rem', fontSize: '0.95rem', borderRadius: '6px', background: 'rgba(15,15,20,0.6)', backdropFilter: 'blur(10px)', display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
              >
                <Phone size={16} color="#d4b86a" /> 024 563 7049
              </a>
              <a
                href="https://wa.me/233271058741"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{ padding: '0.85rem 1.6rem', gap: '0.6rem', fontSize: '0.95rem', borderRadius: '6px', background: 'rgba(15,15,20,0.6)', backdropFilter: 'blur(10px)', display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
              >
                <Smartphone size={16} color="#25D366" /> WhatsApp Us
              </a>
            </motion.div>
          </div>

          {/* Right Column: Interactive Quick-Select Service Cards */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-end',
            gap: '1.4rem',
          }}>
            {/* Card 1: Structural Glazing */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              onClick={() => handleServiceSelectAndScroll('Structural Glazing')}
              style={{
                width: 'clamp(280px, 22vw, 340px)',
                padding: '1.5rem 1.8rem',
                borderRadius: '16px',
                background: selectedService === 'Structural Glazing' ? 'rgba(212,184,106,0.12)' : 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(25px)',
                WebkitBackdropFilter: 'blur(25px)',
                border: '1px solid',
                borderColor: selectedService === 'Structural Glazing' ? '#d4b86a' : 'rgba(255, 255, 255, 0.08)',
                boxShadow: '0 20px 45px rgba(0,0,0,0.6)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              whileHover={{ scale: 1.03, borderColor: '#d4b86a', boxShadow: '0 20px 50px rgba(212,184,106,0.2)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                <div style={{ width: '38px', height: '38px', background: 'rgba(212, 184, 106, 0.12)', color: '#d4b86a', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Building size={20} />
                </div>
                <span style={{ fontSize: '0.72rem', color: '#d4b86a', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Select & Quote →</span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: '#ffffff', marginBottom: '0.35rem', fontWeight: 700 }}>Structural Glazing</h3>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.84rem', lineHeight: 1.5, margin: 0 }}>Curtain walls, frameless systems and architectural facades.</p>
            </motion.div>

            {/* Card 2: Doors & Windows (Staggered Shifted Left) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              onClick={() => handleServiceSelectAndScroll('Doors & Windows')}
              style={{
                width: 'clamp(280px, 22vw, 340px)',
                padding: '1.5rem 1.8rem',
                borderRadius: '16px',
                background: selectedService === 'Doors & Windows' ? 'rgba(212,184,106,0.12)' : 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(25px)',
                WebkitBackdropFilter: 'blur(25px)',
                border: '1px solid',
                borderColor: selectedService === 'Doors & Windows' ? '#d4b86a' : 'rgba(255, 255, 255, 0.08)',
                boxShadow: '0 20px 45px rgba(0,0,0,0.6)',
                marginRight: 'clamp(2.5rem, 5vw, 4.5rem)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              whileHover={{ scale: 1.03, borderColor: '#d4b86a', boxShadow: '0 20px 50px rgba(212,184,106,0.2)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                <div style={{ width: '38px', height: '38px', background: 'rgba(212, 184, 106, 0.12)', color: '#d4b86a', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Layers size={20} />
                </div>
                <span style={{ fontSize: '0.72rem', color: '#d4b86a', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Select & Quote →</span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: '#ffffff', marginBottom: '0.35rem', fontWeight: 700 }}>Doors & Windows</h3>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.84rem', lineHeight: 1.5, margin: 0 }}>Sliding, casement, hinge, louver, and French systems.</p>
            </motion.div>

            {/* Card 3: Specialty Works */}
            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              onClick={() => handleServiceSelectAndScroll('Specialty Works')}
              style={{
                width: 'clamp(280px, 22vw, 340px)',
                padding: '1.5rem 1.8rem',
                borderRadius: '16px',
                background: selectedService === 'Specialty Works' ? 'rgba(212,184,106,0.12)' : 'rgba(255, 255, 255, 0.03)',
                backdropFilter: 'blur(25px)',
                WebkitBackdropFilter: 'blur(25px)',
                border: '1px solid',
                borderColor: selectedService === 'Specialty Works' ? '#d4b86a' : 'rgba(255, 255, 255, 0.08)',
                boxShadow: '0 20px 45px rgba(0,0,0,0.6)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              whileHover={{ scale: 1.03, borderColor: '#d4b86a', boxShadow: '0 20px 50px rgba(212,184,106,0.2)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                <div style={{ width: '38px', height: '38px', background: 'rgba(212, 184, 106, 0.12)', color: '#d4b86a', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Box size={20} />
                </div>
                <span style={{ fontSize: '0.72rem', color: '#d4b86a', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Select & Quote →</span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: '#ffffff', marginBottom: '0.35rem', fontWeight: 700 }}>Specialty Works</h3>
              <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.84rem', lineHeight: 1.5, margin: 0 }}>Handrails, pulpits, showcases and custom fabrication.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Main Form & Information Section ─── */}
      <section id="contact-form-section" className="section-padding" style={{ paddingTop: '5rem', paddingBottom: '7rem', position: 'relative', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', letterSpacing: '0.15em', color: '#d4b86a', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.8rem' }}>
              <div style={{ width: '25px', height: '1px', background: '#d4b86a' }} /> GET IN TOUCH <div style={{ width: '25px', height: '1px', background: '#d4b86a' }} />
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.2rem, 3.5vw, 3.2rem)', fontWeight: 700, color: '#ffffff', margin: 0 }}>
              Request a <span style={{ color: '#d4b86a' }}>Quotation</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', maxWidth: '640px', margin: '1rem auto 0', fontSize: '1.02rem', lineHeight: 1.7 }}>
              Submit your project details below. Our technical estimator will review your measurements and BOQ to deliver a formal proposal within 24 hours.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.25fr', gap: '3rem' }}>
            {/* Left Column: Direct Info & Methods */}
            <motion.div {...fadeUp(0)}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.5rem' }}>
                <ContactInfo icon={<MapPin size={20} />} label="Service Area" text="Serving all 16 regions in Ghana" />
                <ContactInfo icon={<Phone size={20} />} label="Direct Call" text="024 563 7049" href="tel:+233245637049" />
                <ContactInfo icon={<Smartphone size={20} />} label="WhatsApp Inquiry" text="027 105 8741" href="https://wa.me/233271058741" />
                <ContactInfo icon={<Mail size={20} />} label="Official Email" text="sales@dcaluminumventures.com" href="mailto:sales@dcaluminumventures.com" />
              </div>

              {/* Payment Methods */}
              <div style={{
                padding: '1.8rem',
                borderRadius: 'var(--radius-lg)',
                background: 'var(--color-bg-glass)',
                border: '1px solid var(--color-border)',
              }}>
                <h3 style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
                  Accepted Payment Methods
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <PaymentBadge icon={<Smartphone size={16} />} label="Mobile Money (MTN MoMo, Telecel Cash)" />
                  <PaymentBadge icon={<CreditCard size={16} />} label="Bank Transfer / Direct Deposit" />
                  <PaymentBadge icon={<Banknote size={16} />} label="Cash On Site / Verification" />
                </div>
              </div>
            </motion.div>

            {/* Right Column: Quote & Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                padding: '2.5rem',
                borderRadius: 'var(--radius-xl)',
                background: 'rgba(12, 12, 18, 0.94)',
                backdropFilter: 'blur(30px)',
                WebkitBackdropFilter: 'blur(30px)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div style={{
                position: 'absolute', top: '-50px', right: '-50px',
                width: '200px', height: '200px',
                background: 'radial-gradient(circle, var(--color-accent-glow) 0%, transparent 70%)',
                filter: 'blur(40px)', pointerEvents: 'none'
              }} />

              {submitted ? (
                /* ─── Success Confirmation State ─── */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  style={{ textAlign: 'center', padding: '2rem 1rem' }}
                >
                  <div style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'rgba(212, 184, 106, 0.15)',
                    color: '#d4b86a',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.5rem',
                    border: '1px solid rgba(212, 184, 106, 0.3)'
                  }}>
                    <CheckCircle2 size={36} />
                  </div>

                  <span style={{
                    display: 'inline-block',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '100px',
                    background: 'rgba(212,184,106,0.1)',
                    border: '1px solid rgba(212,184,106,0.25)',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: '#d4b86a',
                    marginBottom: '0.75rem',
                    letterSpacing: '0.05em'
                  }}>
                    Quote Reference: {quoteRef}
                  </span>

                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.85rem', marginBottom: '0.75rem', color: '#ffffff' }}>
                    Quote Request Received!
                  </h3>

                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.98rem', lineHeight: 1.7, maxWidth: '440px', margin: '0 auto 2rem' }}>
                    Thank you, <strong style={{ color: '#ffffff' }}>{formData.firstName || 'valued client'}</strong>. We have registered your request for <strong style={{ color: '#d4b86a' }}>{selectedService}</strong>. Charles Donkor and our team will review your specifications and contact you shortly.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', maxWidth: '380px', margin: '0 auto' }}>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{
                        padding: '0.95rem 1.5rem',
                        background: '#25D366',
                        borderColor: '#25D366',
                        color: '#ffffff',
                        fontWeight: 700,
                        fontSize: '0.92rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.6rem',
                        textDecoration: 'none',
                        boxShadow: '0 6px 20px rgba(37, 211, 102, 0.35)'
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                      Send via WhatsApp Now
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn-outline"
                      style={{
                        padding: '0.8rem 1.5rem',
                        fontSize: '0.88rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        background: 'transparent'
                      }}
                    >
                      <RotateCcw size={15} /> Submit Another Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                /* ─── Active Form State ─── */
                <>
                  <h2 style={{ marginBottom: '0.4rem', fontSize: '1.5rem' }}>Send Us a Message</h2>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem', marginBottom: '1.75rem' }}>
                    Fill out the form below and we will prepare a quotation tailored to your architectural plans.
                  </p>

                  <form style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }} onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <FormField
                        label="First Name"
                        placeholder="Charles"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        focused={focusedField === 'first'}
                        onFocus={() => setFocusedField('first')}
                        onBlur={() => setFocusedField(null)}
                      />
                      <FormField
                        label="Last Name"
                        placeholder="Donkor"
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        focused={focusedField === 'last'}
                        onFocus={() => setFocusedField('last')}
                        onBlur={() => setFocusedField(null)}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <FormField
                        label="Phone Number"
                        type="tel"
                        placeholder="024 563 7049"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        focused={focusedField === 'phone'}
                        onFocus={() => setFocusedField('phone')}
                        onBlur={() => setFocusedField(null)}
                      />
                      <FormField
                        label="Email Address"
                        type="email"
                        placeholder="client@example.com"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        focused={focusedField === 'email'}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                      />
                    </div>

                    {/* Service Interest Category Filter Tabs */}
                    <div>
                      <label style={{
                        display: 'block',
                        marginBottom: '0.55rem',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: 'var(--color-text-secondary)',
                      }}>
                        Required Aluminum Service / System
                      </label>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {['Doors & Windows', 'Structural Glazing', 'Specialty Works', 'Real Estate & Autos'].map(svc => {
                          const isSel = selectedService === svc;
                          return (
                            <button
                              key={svc}
                              type="button"
                              onClick={() => setSelectedService(svc)}
                              style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '100px',
                                fontSize: '0.8rem',
                                fontWeight: 600,
                                border: '1px solid',
                                borderColor: isSel ? '#d4b86a' : 'rgba(255,255,255,0.12)',
                                background: isSel ? '#d4b86a' : 'rgba(255,255,255,0.03)',
                                color: isSel ? '#050505' : 'rgba(255,255,255,0.75)',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                boxShadow: isSel ? '0 4px 14px rgba(212,184,106,0.35)' : 'none',
                              }}
                            >
                              {svc}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label style={{
                        display: 'block',
                        marginBottom: '0.45rem',
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: focusedField === 'message' ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                        transition: 'color var(--transition-fast)'
                      }}>
                        Project Details & Specifications
                      </label>
                      <textarea
                        placeholder="Describe your dimensions, location, estimated quantities or profile preferences..."
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        style={{
                          ...inputBase,
                          minHeight: '120px',
                          resize: 'vertical',
                          borderColor: focusedField === 'message' ? 'var(--color-accent)' : 'var(--color-border)',
                          boxShadow: focusedField === 'message' ? '0 0 0 3px var(--color-accent-glow)' : 'none',
                        }}
                      />
                    </div>

                    <button type="submit" className="btn-primary" style={{
                      padding: '0.95rem',
                      width: '100%',
                      marginTop: '0.4rem',
                      fontSize: '0.95rem',
                      fontWeight: 700,
                      gap: '0.5rem'
                    }}>
                      <Send size={16} /> Submit Quotation Request
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ─── Sub-components ─── */

function ContactInfo({ icon, label, text, href }) {
  const content = (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '1.15rem 1.25rem',
      borderRadius: 'var(--radius-md)',
      background: 'var(--color-bg-glass)',
      border: '1px solid var(--color-border)',
      transition: 'all var(--transition-normal)',
    }}>
      <div style={{
        width: '42px', height: '42px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--color-accent-soft)',
        color: 'var(--color-accent)',
        borderRadius: 'var(--radius-sm)',
        flexShrink: 0
      }}>{icon}</div>
      <div>
        <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', marginBottom: '0.15rem' }}>{label}</div>
        <div style={{ fontWeight: 500, fontSize: '0.95rem' }}>{text}</div>
      </div>
    </div>
  );

  if (href) {
    return <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} style={{ textDecoration: 'none', color: 'inherit' }}>{content}</a>;
  }
  return content;
}

function PaymentBadge({ icon, label }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '0.65rem 0.9rem',
      borderRadius: 'var(--radius-sm)',
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid var(--color-border)',
    }}>
      <span style={{ color: 'var(--color-accent-green)' }}>{icon}</span>
      <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{label}</span>
    </div>
  );
}

function FormField({ label, type = 'text', placeholder, required, value, onChange, focused, onFocus, onBlur }) {
  return (
    <div>
      <label style={{
        display: 'block',
        marginBottom: '0.4rem',
        fontSize: '0.84rem',
        fontWeight: 600,
        color: focused ? 'var(--color-accent)' : 'var(--color-text-secondary)',
        transition: 'color var(--transition-fast)'
      }}>
        {label} {required && <span style={{ color: '#d4b86a' }}>*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        style={{
          ...inputBase,
          borderColor: focused ? 'var(--color-accent)' : 'var(--color-border)',
          boxShadow: focused ? '0 0 0 3px var(--color-accent-glow)' : 'none',
        }}
      />
    </div>
  );
}

const inputBase = {
  width: '100%',
  padding: '0.75rem 0.95rem',
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-sm)',
  color: 'var(--color-text-primary)',
  fontFamily: 'var(--font-primary)',
  fontSize: '0.9rem',
  outline: 'none',
  transition: 'all 0.2s ease',
};
