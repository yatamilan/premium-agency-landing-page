import React, { useEffect, useRef } from 'react';
import { FiArrowRight, FiMessageCircle } from 'react-icons/fi';

const CTABanner: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
          else entry.target.classList.remove('visible');
        });
      },
      { threshold: 0.2 }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal, .reveal-scale');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-16 overflow-hidden"
      style={{ background: '#0a0a1a' }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className="reveal-scale relative p-10 md:p-16 rounded-3xl overflow-hidden text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(108,99,255,0.15) 0%, rgba(247,37,133,0.1) 50%, rgba(76,201,240,0.1) 100%)',
            border: '1px solid rgba(108,99,255,0.25)',
          }}
        >
          {/* Background animation */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(108,99,255,0.12) 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(247,37,133,0.1) 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(76,201,240,0.1) 0%, transparent 70%)' }}
          />

          {/* Content */}
          <div className="relative z-10">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ background: 'rgba(108,99,255,0.15)', border: '1px solid rgba(108,99,255,0.3)' }}
            >
              <span style={{ color: '#6c63ff', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '1px' }}>
                🚀 LIMITED OFFER — FREE CONSULTATION
              </span>
            </div>

            <h2
              style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                color: '#fff',
                lineHeight: 1.2,
                marginBottom: '1rem',
              }}
            >
              Ready to Build Something
              <br />
              <span className="gradient-text">Extraordinary?</span>
            </h2>

            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1rem', lineHeight: 1.8, maxWidth: 480, margin: '0 auto 2.5rem', }}>
              Join 300+ businesses that transformed their digital presence with HiFi_CodeIT.
              Your success story starts with a conversation.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => handleScroll('contact')}
                className="btn-primary px-8 py-4 text-base flex items-center gap-2"
              >
                <span>Start Free Consultation</span>
                <FiArrowRight size={18} />
              </button>
              <button
                onClick={() => handleScroll('portfolio')}
                className="btn-outline px-8 py-4 text-base flex items-center gap-2"
              >
                <FiMessageCircle size={18} />
                <span>See Our Work</span>
              </button>
            </div>

            {/* Trust row */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
              {[
                { icon: '✅', text: 'No commitment required' },
                { icon: '⚡', text: 'Response in 24hrs' },
                { icon: '🔒', text: '100% Confidential' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2">
                  <span>{item.icon}</span>
                  <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.83rem' }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
