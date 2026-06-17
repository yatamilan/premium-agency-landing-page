import React, { useEffect, useRef } from 'react';

const techStack = [
  { name: 'React', icon: '⚛️' },
  { name: 'Next.js', icon: '▲' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'TypeScript', icon: '🔷' },
  { name: 'Shopify', icon: '🛍️' },
  { name: 'Firebase', icon: '🔥' },
  { name: 'MongoDB', icon: '🍃' },
  { name: 'AWS', icon: '☁️' },
  { name: 'Figma', icon: '🎨' },
  { name: 'Flutter', icon: '💙' },
  { name: 'GraphQL', icon: '🔺' },
  { name: 'Tailwind', icon: '🌊' },
  { name: 'WordPress', icon: '🔵' },
  { name: 'Python', icon: '🐍' },
];

const TechBanner: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
          else entry.target.classList.remove('visible');
        });
      },
      { threshold: 0.3 }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const doubled = [...techStack, ...techStack];

  return (
    <section
      ref={sectionRef}
      className="relative py-16 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #07071a 0%, #0a0a1a 100%)', borderTop: '1px solid rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}
    >
      <div className="text-center mb-8 reveal">
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', letterSpacing: '3px', fontWeight: 600, textTransform: 'uppercase' }}>
          Technologies We Master
        </p>
      </div>

      {/* Row 1 – left scroll */}
      <div className="overflow-hidden mb-4">
        <div
          className="flex gap-4 w-max"
          style={{ animation: 'marqueeLeft 30s linear infinite' }}
        >
          {doubled.map((tech, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full flex-shrink-0 transition-all duration-300 cursor-default"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(108,99,255,0.12)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(108,99,255,0.3)';
                (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
                (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
              }}
            >
              <span>{tech.icon}</span>
              <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', fontWeight: 500, whiteSpace: 'nowrap' }}>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 – right scroll */}
      <div className="overflow-hidden">
        <div
          className="flex gap-4 w-max"
          style={{ animation: 'marqueeRight 25s linear infinite' }}
        >
          {[...doubled].reverse().map((tech, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full flex-shrink-0 transition-all duration-300 cursor-default"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(247,37,133,0.1)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(247,37,133,0.25)';
                (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.05)';
                (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
              }}
            >
              <span>{tech.icon}</span>
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', fontWeight: 500, whiteSpace: 'nowrap' }}>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marqueeLeft {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
};

export default TechBanner;
