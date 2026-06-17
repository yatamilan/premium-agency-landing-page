import React, { useEffect, useRef } from 'react';
import {
  FiZap, FiLayers, FiBarChart2, FiSmartphone,
  FiShield, FiHeadphones,
} from 'react-icons/fi';

const features = [
  {
    icon: <FiZap size={26} />,
    title: 'Lightning Fast Delivery',
    desc: 'We ship projects on time, every time. Our agile process ensures rapid delivery without compromising quality.',
    color: '#f59e0b',
    stat: '2-4 Weeks',
    statLabel: 'Avg. Delivery',
  },
  {
    icon: <FiLayers size={26} />,
    title: 'Modern Design',
    desc: 'Cutting-edge UI/UX with premium aesthetics. We design experiences that captivate and convert.',
    color: '#6c63ff',
    stat: '100%',
    statLabel: 'Custom Design',
  },
  {
    icon: <FiBarChart2 size={26} />,
    title: 'SEO Friendly',
    desc: 'Every site we build is SEO-optimized from the ground up to rank higher and drive organic traffic.',
    color: '#10b981',
    stat: 'Top 3',
    statLabel: 'Avg. Rankings',
  },
  {
    icon: <FiSmartphone size={26} />,
    title: 'Mobile Responsive',
    desc: 'Flawless experience across all devices — from mobile to 4K desktop. 100% responsive, always.',
    color: '#4cc9f0',
    stat: 'All Devices',
    statLabel: 'Compatible',
  },
  {
    icon: <FiShield size={26} />,
    title: 'Secure Development',
    desc: 'Bank-level security standards with SSL, data encryption, and regular security audits built in.',
    color: '#f72585',
    stat: '256-bit',
    statLabel: 'Encryption',
  },
  {
    icon: <FiHeadphones size={26} />,
    title: 'Lifetime Support',
    desc: 'We are with you long after launch. Dedicated support, maintenance & updates for your peace of mind.',
    color: '#8b5cf6',
    stat: '24/7',
    statLabel: 'Support',
  },
];

const WhyUs: React.FC = () => {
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
    const els = sectionRef.current?.querySelectorAll('.reveal, .reveal-scale, .reveal-left, .reveal-right');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #07071a 0%, #0a0a1a 100%)' }}
    >
      <div className="orb orb-purple" style={{ width: 500, height: 500, top: '10%', right: '-8%', opacity: 0.2 }} />
      <div className="orb orb-pink" style={{ width: 400, height: 400, bottom: '5%', left: '-8%', opacity: 0.15 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="section-label reveal mb-4">Why HiFi_CodeIT</div>
            <h2
              className="reveal"
              style={{
                fontFamily: 'Syne, sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(2rem,4vw,3.2rem)',
                color: '#fff',
                marginTop: '1rem',
                lineHeight: 1.2,
              }}
            >
              The Agency Built
              <br />
              <span className="gradient-text">For Your Success</span>
            </h2>
            <p className="reveal mt-6" style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.9, fontSize: '1rem', maxWidth: 460 }}>
              We combine technical excellence with creative vision to deliver digital solutions
              that don't just look amazing — they perform, convert, and scale with your business.
            </p>

            {/* Process steps */}
            <div className="reveal mt-10 space-y-4">
              {[
                { step: '01', title: 'Discovery & Strategy', desc: 'We deep-dive into your business, goals, and competitors.' },
                { step: '02', title: 'Design & Prototype', desc: 'Crafting pixel-perfect designs and interactive prototypes.' },
                { step: '03', title: 'Development & Testing', desc: 'Building with clean code, rigorous testing and QA.' },
                { step: '04', title: 'Launch & Growth', desc: 'Go live and scale with ongoing support and optimization.' },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4 p-4 rounded-xl group transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(108,99,255,0.08)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(108,99,255,0.25)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.02)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.05)';
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 text-sm font-bold"
                    style={{ background: 'rgba(108,99,255,0.15)', color: '#6c63ff', border: '1px solid rgba(108,99,255,0.3)', fontFamily: 'Syne, sans-serif' }}
                  >
                    {item.step}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.95rem', marginBottom: 2 }}>{item.title}</div>
                    <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.83rem', lineHeight: 1.6 }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className="reveal-scale group relative p-6 rounded-2xl overflow-hidden cursor-default"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  transition: 'all 0.4s ease',
                  transitionDelay: `${(i % 3) * 0.1}s`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = `rgba(${parseInt(feature.color.slice(1,3),16)}, ${parseInt(feature.color.slice(3,5),16)}, ${parseInt(feature.color.slice(5,7),16)}, 0.08)`;
                  (e.currentTarget as HTMLElement).style.borderColor = `${feature.color}40`;
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)';
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 40px ${feature.color}20`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                }}
              >
                {/* Icon + stat */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: `${feature.color}18`, color: feature.color, border: `1px solid ${feature.color}30` }}
                  >
                    {feature.icon}
                  </div>
                  <div className="text-right">
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: feature.color, fontSize: '1.1rem', lineHeight: 1 }}>{feature.stat}</div>
                    <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.7rem', marginTop: 2 }}>{feature.statLabel}</div>
                  </div>
                </div>

                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
                  {feature.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem', lineHeight: 1.7 }}>
                  {feature.desc}
                </p>

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: `linear-gradient(90deg, ${feature.color}, transparent)` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
