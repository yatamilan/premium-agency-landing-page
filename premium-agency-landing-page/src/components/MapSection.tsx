import React, { useEffect, useRef } from 'react';
import { FiMapPin, FiPhone, FiMail, FiNavigation, FiClock } from 'react-icons/fi';

const MapSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
          else entry.target.classList.remove('visible');
        });
      },
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const contactDetails = [
    {
      icon: <FiMapPin size={18} />,
      label: 'Office Address',
      value: '42 Innovation Drive, Tech Park, Silicon Valley, CA 94025',
      color: '#6c63ff',
    },
    {
      icon: <FiPhone size={18} />,
      label: 'Phone Number',
      value: '+1 (888) 424-3248',
      color: '#f72585',
    },
    {
      icon: <FiMail size={18} />,
      label: 'Email Address',
      value: 'hello@hificodeit.com',
      color: '#4cc9f0',
    },
    {
      icon: <FiClock size={18} />,
      label: 'Business Hours',
      value: 'Mon – Fri: 9 AM – 6 PM PST',
      color: '#10b981',
    },
  ];

  return (
    <section
      id="map"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: '#07071a' }}
    >
      <div className="orb orb-purple" style={{ width: 400, height: 400, top: '0%', right: '-5%', opacity: 0.2 }} />
      <div className="orb orb-cyan" style={{ width: 300, height: 300, bottom: '0%', left: '-5%', opacity: 0.15 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label reveal mb-4">Find Us</div>
          <h2
            className="reveal"
            style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem,4vw,3.2rem)', color: '#fff', marginTop: '1rem', lineHeight: 1.2 }}
          >
            Visit Our <span className="gradient-text">Creative Studio</span>
          </h2>
          <p className="reveal mt-4" style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 500, margin: '1rem auto 0', lineHeight: 1.8 }}>
            Based in Silicon Valley, serving clients globally. Come say hello or reach us digitally.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Contact Info Panel */}
          <div className="lg:col-span-2 reveal-left space-y-4">
            {contactDetails.map((item) => (
              <div
                key={item.label}
                className="flex items-start gap-4 p-5 rounded-2xl group transition-all duration-300 hover:scale-[1.02]"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = `${item.color}40`;
                  (e.currentTarget as HTMLElement).style.background = `${item.color}08`;
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 10px 30px ${item.color}20`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                  style={{ background: `${item.color}18`, color: item.color, border: `1px solid ${item.color}30` }}
                >
                  {item.icon}
                </div>
                <div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: 4 }}>
                    {item.label}
                  </div>
                  <div style={{ color: '#fff', fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {item.value}
                  </div>
                </div>
              </div>
            ))}

            {/* Direction Button */}
            <a
              href="https://maps.google.com/?q=Silicon+Valley+CA"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center justify-center gap-2 py-4 text-base mt-4 w-full"
            >
              <FiNavigation size={18} />
              <span>Get Directions</span>
            </a>

            {/* Social links */}
            <div className="flex gap-3 pt-2">
              {['Twitter', 'LinkedIn', 'Instagram', 'Dribbble'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="flex-1 py-2.5 rounded-xl text-xs font-medium text-center transition-all duration-300 hover:scale-105"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(108,99,255,0.15)';
                    (e.currentTarget as HTMLElement).style.color = '#6c63ff';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(108,99,255,0.3)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
                    (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.6)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
                  }}
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-3 reveal-right">
            <div
              className="map-container relative rounded-2xl overflow-hidden"
              style={{ height: 420, border: '1px solid rgba(108,99,255,0.15)', boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}
            >
              <iframe
                title="HiFi_CodeIT Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d404760.56614775415!2d-122.29212!3d37.45438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb68ad0cfc739%3A0x7eb356b66bd4b50e!2sSilicon%20Valley%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Overlay Pin */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                style={{ zIndex: 10 }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #6c63ff, #f72585)',
                    boxShadow: '0 0 30px rgba(108,99,255,0.7)',
                    animation: 'pulse 2s ease-in-out infinite',
                  }}
                >
                  <FiMapPin size={20} color="white" />
                </div>
                <div
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45"
                  style={{ background: 'linear-gradient(135deg, #6c63ff, #f72585)' }}
                />
              </div>

              {/* Address card overlay */}
              <div
                className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-72 p-4 rounded-xl"
                style={{ background: 'rgba(7,7,26,0.92)', backdropFilter: 'blur(20px)', border: '1px solid rgba(108,99,255,0.2)' }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full" style={{ background: '#10b981', boxShadow: '0 0 6px #10b981' }} />
                  <span style={{ color: '#10b981', fontSize: '0.75rem', fontWeight: 600 }}>Open Now</span>
                </div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>HiFi_CodeIT Studio</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', lineHeight: 1.5 }}>42 Innovation Drive, Silicon Valley, CA 94025</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); box-shadow: 0 0 30px rgba(108,99,255,0.7); }
          50% { transform: translate(-50%, -50%) scale(1.1); box-shadow: 0 0 50px rgba(108,99,255,0.9); }
        }
      `}</style>
    </section>
  );
};

export default MapSection;
