import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

const Counter: React.FC<CounterProps> = ({ end, suffix = '', prefix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.5 });
  const hasStarted = useRef(false);

  useEffect(() => {
    if (inView && !hasStarted.current) {
      hasStarted.current = true;
      const startTime = performance.now();
      const step = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(eased * end));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
    if (!inView) {
      hasStarted.current = false;
      setCount(0);
    }
  }, [inView, end, duration]);

  return (
    <span ref={ref} className="stat-number">
      {prefix}{count}{suffix}
    </span>
  );
};

const stats = [
  { value: 500, suffix: '+', label: 'Projects Delivered', icon: '🚀', desc: 'Across all industries worldwide' },
  { value: 300, suffix: '+', label: 'Happy Clients', icon: '🤝', desc: 'Businesses we have transformed' },
  { value: 50, suffix: '+', label: 'Industries Served', icon: '🌐', desc: 'From startups to enterprises' },
  { value: 99, suffix: '%', label: 'Client Satisfaction', icon: '⭐', desc: 'Based on post-project reviews' },
];

const Stats: React.FC = () => {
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
    const els = sectionRef.current?.querySelectorAll('.reveal, .reveal-scale');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a0a1a 0%, #0d0d2b 50%, #0a0a1a 100%)' }}
    >
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-50" />

      {/* Orbs */}
      <div className="orb orb-purple" style={{ width: 600, height: 600, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', opacity: 0.15 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label reveal mb-4">By The Numbers</div>
          <h2
            className="reveal"
            style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem,4vw,3.2rem)', color: '#fff', marginTop: '1rem' }}
          >
            Results That <span className="gradient-text">Matter</span>
          </h2>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="reveal-scale group relative p-8 rounded-2xl text-center overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                transition: 'all 0.4s ease',
                transitionDelay: `${i * 0.1}s`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(108,99,255,0.08)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(108,99,255,0.3)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-8px)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 25px 50px rgba(108,99,255,0.2)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              {/* Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: 'radial-gradient(circle at center, rgba(108,99,255,0.15) 0%, transparent 70%)' }}
              />

              {/* Icon */}
              <div className="text-4xl mb-4">{stat.icon}</div>

              {/* Counter */}
              <div className="mb-2">
                <Counter end={stat.value} suffix={stat.suffix} duration={2200} />
              </div>

              {/* Label */}
              <div
                className="font-bold mb-1"
                style={{ fontFamily: 'Syne, sans-serif', fontSize: '1rem', color: '#fff' }}
              >
                {stat.label}
              </div>

              {/* Description */}
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', lineHeight: 1.5 }}>
                {stat.desc}
              </div>

              {/* Bottom line */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
                style={{ background: 'linear-gradient(90deg, #6c63ff, #f72585)' }}
              />
            </div>
          ))}
        </div>

        {/* Decorative marquee */}
        <div className="mt-20 overflow-hidden">
          <div
            className="flex gap-8 whitespace-nowrap"
            style={{ animation: 'marquee 25s linear infinite' }}
          >
            {['Web Development', 'Mobile Apps', 'UI/UX Design', 'E-commerce', 'SEO Optimization', 'Digital Marketing', 'Branding', 'Cloud Solutions', 'Web Development', 'Mobile Apps', 'UI/UX Design', 'E-commerce', 'SEO Optimization', 'Digital Marketing', 'Branding', 'Cloud Solutions'].map((text, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-3 px-5 py-2 rounded-full flex-shrink-0"
                style={{ background: 'rgba(108,99,255,0.08)', border: '1px solid rgba(108,99,255,0.15)', color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', fontWeight: 500 }}
              >
                <span style={{ color: '#6c63ff' }}>✦</span> {text}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default Stats;
