import React, { useEffect, useRef } from 'react';
import {
  FiCode, FiLayout, FiShoppingCart, FiSearch,
  FiTrendingUp, FiFeather, FiSmartphone, FiPenTool,
} from 'react-icons/fi';

const services = [
  {
    icon: <FiCode size={28} />,
    title: 'Website Development',
    desc: 'Fast, scalable, and pixel-perfect websites built with the latest technologies.',
    color: '#6c63ff',
    glow: 'rgba(108,99,255,0.3)',
    details: ['React / Next.js', 'Custom CMS', 'API Integration', '99.9% Uptime'],
  },
  {
    icon: <FiLayout size={28} />,
    title: 'Landing Pages',
    desc: 'High-converting landing pages designed to capture leads and skyrocket conversions.',
    color: '#f72585',
    glow: 'rgba(247,37,133,0.3)',
    details: ['A/B Testing', 'Lead Capture', 'Analytics', 'Fast Load'],
  },
  {
    icon: <FiShoppingCart size={28} />,
    title: 'E-commerce Development',
    desc: 'End-to-end e-commerce solutions with powerful features that drive online revenue.',
    color: '#4cc9f0',
    glow: 'rgba(76,201,240,0.3)',
    details: ['Shopify / WooCommerce', 'Payment Gateway', 'Inventory Mgmt', 'Order Tracking'],
  },
  {
    icon: <FiSearch size={28} />,
    title: 'SEO Optimization',
    desc: 'Data-driven SEO strategies that boost rankings and bring organic traffic that converts.',
    color: '#10b981',
    glow: 'rgba(16,185,129,0.3)',
    details: ['On-Page SEO', 'Technical SEO', 'Link Building', 'Local SEO'],
  },
  {
    icon: <FiTrendingUp size={28} />,
    title: 'Digital Marketing',
    desc: 'Full-funnel digital campaigns across all platforms to grow your audience and revenue.',
    color: '#f59e0b',
    glow: 'rgba(245,158,11,0.3)',
    details: ['Google Ads', 'Social Media', 'Email Marketing', 'Analytics'],
  },
  {
    icon: <FiFeather size={28} />,
    title: 'Branding',
    desc: 'Cohesive brand identities that tell your story and make a lasting impression.',
    color: '#8b5cf6',
    glow: 'rgba(139,92,246,0.3)',
    details: ['Logo Design', 'Brand Guide', 'Typography', 'Color System'],
  },
  {
    icon: <FiSmartphone size={28} />,
    title: 'Mobile Apps',
    desc: 'Native and cross-platform mobile applications that deliver exceptional user experiences.',
    color: '#ec4899',
    glow: 'rgba(236,72,153,0.3)',
    details: ['iOS & Android', 'React Native', 'Flutter', 'App Store Deploy'],
  },
  {
    icon: <FiPenTool size={28} />,
    title: 'UI/UX Design',
    desc: 'Intuitive, beautiful user interfaces and experiences grounded in research and empathy.',
    color: '#06b6d4',
    glow: 'rgba(6,182,212,0.3)',
    details: ['User Research', 'Wireframing', 'Prototyping', 'Design System'],
  },
];

const Services: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
          else entry.target.classList.remove('visible');
        });
      },
      { threshold: 0.1, rootMargin: '-40px 0px' }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal, .reveal-scale');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #07071a 0%, #0a0a1a 100%)' }}
    >
      <div className="orb orb-cyan" style={{ width: 500, height: 500, top: '5%', left: '-10%', opacity: 0.2 }} />
      <div className="orb orb-purple" style={{ width: 400, height: 400, bottom: '0%', right: '-8%', opacity: 0.25 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label reveal mb-4">What We Do</div>
          <h2
            className="reveal"
            style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              color: '#fff',
              marginTop: '1rem',
              lineHeight: 1.2,
            }}
          >
            Services That
            <br />
            <span className="gradient-text">Drive Real Results</span>
          </h2>
          <p className="reveal mt-4" style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 540, margin: '1rem auto 0', lineHeight: 1.8 }}>
            From concept to launch and beyond — we provide end-to-end digital services
            tailored to your unique business goals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className="reveal-scale group relative p-6 rounded-2xl cursor-pointer overflow-hidden shine-effect"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                transition: 'all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)',
                transitionDelay: `${(i % 4) * 0.08}s`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = `rgba(${service.glow.replace('rgba(','').replace(')','').split(',').slice(0,3).join(',')}, 0.08)`;
                (e.currentTarget as HTMLElement).style.borderColor = `${service.color}40`;
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-10px) scale(1.02)';
                (e.currentTarget as HTMLElement).style.boxShadow = `0 30px 60px ${service.glow}`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(0) scale(1)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${service.color}18`, border: `1px solid ${service.color}30`, color: service.color }}
              >
                {service.icon}
              </div>

              {/* Title */}
              <h3
                className="font-bold mb-3"
                style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.05rem', color: '#fff', lineHeight: 1.3 }}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '1.2rem' }}>
                {service.desc}
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-1.5">
                {service.details.map((d) => (
                  <span
                    key={d}
                    className="px-2 py-0.5 rounded-full text-xs"
                    style={{ background: `${service.color}15`, color: service.color, border: `1px solid ${service.color}25`, fontWeight: 500 }}
                  >
                    {d}
                  </span>
                ))}
              </div>

              {/* Bottom gradient line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: `linear-gradient(90deg, transparent, ${service.color}, transparent)` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
