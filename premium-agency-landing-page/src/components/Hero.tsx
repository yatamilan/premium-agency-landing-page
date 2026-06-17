import React, { useEffect, useRef } from 'react';
import { FiArrowRight, FiPlay } from 'react-icons/fi';

const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  size: Math.random() * 6 + 2,
  left: Math.random() * 100,
  delay: Math.random() * 8,
  duration: Math.random() * 10 + 8,
  opacity: Math.random() * 0.5 + 0.1,
}));

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const xRatio = (clientX / innerWidth - 0.5) * 20;
      const yRatio = (clientY / innerHeight - 0.5) * 20;
      const orb1 = heroRef.current.querySelector('.hero-orb-1') as HTMLElement;
      const orb2 = heroRef.current.querySelector('.hero-orb-2') as HTMLElement;
      if (orb1) orb1.style.transform = `translate(${xRatio}px, ${yRatio}px)`;
      if (orb2) orb2.style.transform = `translate(${-xRatio}px, ${-yRatio}px)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden animated-gradient grid-bg noise"
    >
      {/* Glow orbs */}
      <div
        className="hero-orb-1 orb orb-purple"
        style={{ width: 600, height: 600, top: '-15%', left: '-10%', transition: 'transform 0.3s ease' }}
      />
      <div
        className="hero-orb-2 orb orb-pink"
        style={{ width: 500, height: 500, bottom: '-10%', right: '-8%', transition: 'transform 0.3s ease' }}
      />
      <div
        className="orb orb-cyan"
        style={{ width: 300, height: 300, top: '40%', right: '20%' }}
      />

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.left}%`,
              bottom: '-20px',
              background: p.id % 3 === 0
                ? 'rgba(108,99,255,0.6)'
                : p.id % 3 === 1
                ? 'rgba(247,37,133,0.5)'
                : 'rgba(76,201,240,0.5)',
              opacity: p.opacity,
              animation: `particle-float ${p.duration}s linear ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="shape-1 absolute"
          style={{
            width: 120,
            height: 120,
            top: '15%',
            left: '8%',
            background: 'linear-gradient(135deg, rgba(108,99,255,0.15), rgba(247,37,133,0.15))',
            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
            border: '1px solid rgba(108,99,255,0.2)',
            backdropFilter: 'blur(10px)',
          }}
        />
        <div
          className="shape-2 absolute"
          style={{
            width: 80,
            height: 80,
            top: '20%',
            right: '12%',
            background: 'linear-gradient(135deg, rgba(76,201,240,0.15), rgba(108,99,255,0.15))',
            borderRadius: '50%',
            border: '1px solid rgba(76,201,240,0.2)',
            backdropFilter: 'blur(10px)',
          }}
        />
        <div
          className="shape-3 absolute"
          style={{
            width: 60,
            height: 60,
            bottom: '25%',
            left: '15%',
            background: 'rgba(247,37,133,0.1)',
            rotate: '45deg',
            border: '1px solid rgba(247,37,133,0.2)',
          }}
        />
        <div
          className="shape-1 absolute"
          style={{
            width: 150,
            height: 150,
            bottom: '15%',
            right: '8%',
            background: 'linear-gradient(135deg, rgba(76,201,240,0.1), rgba(108,99,255,0.1))',
            borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%',
            border: '1px solid rgba(76,201,240,0.15)',
            backdropFilter: 'blur(10px)',
          }}
        />
      </div>

      {/* Hero content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full"
          style={{
            background: 'rgba(108,99,255,0.12)',
            border: '1px solid rgba(108,99,255,0.25)',
            backdropFilter: 'blur(10px)',
            animation: 'fadeInDown 0.8s ease 0.2s both',
          }}
        >
          <span
            className="inline-block w-2 h-2 rounded-full"
            style={{ background: '#10b981', boxShadow: '0 0 8px #10b981', animation: 'ping 1.5s ease infinite' }}
          />
          <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', letterSpacing: '1.5px', fontWeight: 500 }}>
            PREMIUM DIGITAL AGENCY
          </span>
        </div>

        {/* Main headline */}
        <h1
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(2.5rem, 6vw, 5rem)',
            lineHeight: 1.1,
            marginBottom: '1.5rem',
            animation: 'fadeInUp 0.8s ease 0.4s both',
          }}
        >
          <span style={{ color: '#fff' }}>One Solution</span>
          <br />
          <span className="gradient-text">For Every Business</span>
        </h1>

        {/* Brand name */}
        <div
          style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.5)',
            marginBottom: '1.5rem',
            animation: 'fadeInUp 0.8s ease 0.5s both',
          }}
        >
          — HiFi_CodeIT —
        </div>

        {/* Supporting text */}
        <p
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'rgba(255,255,255,0.6)',
            maxWidth: 640,
            margin: '0 auto 2.5rem',
            lineHeight: 1.8,
            fontWeight: 400,
            animation: 'fadeInUp 0.8s ease 0.6s both',
          }}
        >
          We craft stunning digital experiences — from high-converting websites and e-commerce
          stores to powerful mobile apps and SEO strategies that drive real business growth.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animation: 'fadeInUp 0.8s ease 0.8s both' }}
        >
          <button
            className="btn-primary px-8 py-4 text-base flex items-center gap-2"
            onClick={() => handleScroll('contact')}
          >
            <span>Get Started Today</span>
            <FiArrowRight size={18} />
          </button>
          <button
            className="btn-outline px-8 py-4 text-base flex items-center gap-2"
            onClick={() => handleScroll('portfolio')}
          >
            <div
              className="flex items-center justify-center w-7 h-7 rounded-full"
              style={{ background: 'rgba(108,99,255,0.3)', border: '1px solid rgba(108,99,255,0.4)' }}
            >
              <FiPlay size={12} fill="white" />
            </div>
            View Portfolio
          </button>
        </div>

        {/* Stats row */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 mt-16"
          style={{ animation: 'fadeInUp 0.8s ease 1s both' }}
        >
          {[
            { label: 'Projects Delivered', value: '500+' },
            { label: 'Happy Clients', value: '300+' },
            { label: 'Industries Served', value: '50+' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 800,
                  fontSize: '2rem',
                  background: 'linear-gradient(135deg, #6c63ff, #f72585)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {stat.value}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', letterSpacing: '1px', marginTop: 2 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ animation: 'fadeIn 1s ease 1.5s both' }}
      >
        <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem', letterSpacing: '2px' }}>SCROLL DOWN</span>
        <div
          className="w-6 h-10 rounded-full flex items-start justify-center pt-2"
          style={{ border: '1px solid rgba(255,255,255,0.15)' }}
        >
          <div
            className="w-1 h-3 rounded-full"
            style={{
              background: 'linear-gradient(180deg, #6c63ff, #f72585)',
              animation: 'scrollDown 2s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes scrollDown {
          0%,100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.3; }
        }
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
