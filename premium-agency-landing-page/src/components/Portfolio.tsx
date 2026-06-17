import React, { useEffect, useRef, useState } from 'react';
import { FiExternalLink, FiArrowRight } from 'react-icons/fi';

const categories = ['All', 'E-commerce', 'Healthcare', 'Education', 'Real Estate', 'Fitness', 'Food & Dining'];

const projects = [
  {
    title: 'FoodieRush – Food Delivery Platform',
    category: 'Food & Dining',
    tags: ['React', 'Node.js', 'MongoDB'],
    img: 'https://images.pexels.com/photos/6605251/pexels-photo-6605251.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    color: '#f97316',
  },
  {
    title: 'LuxeStyle – Fashion E-commerce',
    category: 'E-commerce',
    tags: ['Next.js', 'Shopify', 'Tailwind'],
    img: 'https://images.pexels.com/photos/16385809/pexels-photo-16385809.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    color: '#a855f7',
  },
  {
    title: 'PrimeCare – Healthcare Portal',
    category: 'Healthcare',
    tags: ['React', 'HIPAA', 'Telemedicine'],
    img: 'https://images.pexels.com/photos/7722917/pexels-photo-7722917.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    color: '#0ea5e9',
  },
  {
    title: 'EduVerse – LMS Platform',
    category: 'Education',
    tags: ['Vue.js', 'Laravel', 'MySQL'],
    img: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    color: '#eab308',
  },
  {
    title: 'NestFinder – Real Estate App',
    category: 'Real Estate',
    tags: ['React Native', 'Maps API', 'Firebase'],
    img: 'https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    color: '#10b981',
  },
  {
    title: 'IronGym – Fitness Platform',
    category: 'Fitness',
    tags: ['React', 'Stripe', 'Express'],
    img: 'https://images.pexels.com/photos/7031705/pexels-photo-7031705.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    color: '#22c55e',
  },
  {
    title: 'GlowShop – Beauty E-commerce',
    category: 'E-commerce',
    tags: ['WooCommerce', 'WordPress', 'SEO'],
    img: 'https://images.pexels.com/photos/5632324/pexels-photo-5632324.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    color: '#ec4899',
  },
  {
    title: 'SnapMoments – Photography Portfolio',
    category: 'Real Estate',
    tags: ['Gatsby', 'Cloudinary', 'GraphQL'],
    img: 'https://images.pexels.com/photos/33827641/pexels-photo-33827641.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=800',
    color: '#8b5cf6',
  },
];

const Portfolio: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('All');
  const [visible, setVisible] = useState<number[]>([]);

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  useEffect(() => {
    setVisible([]);
    const timer = setTimeout(() => {
      filtered.forEach((_, i) => {
        setTimeout(() => setVisible(prev => [...prev, i]), i * 100);
      });
    }, 50);
    return () => clearTimeout(timer);
  }, [active]);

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
      id="portfolio"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: '#07071a' }}
    >
      <div className="orb orb-purple" style={{ width: 500, height: 500, top: '20%', left: '-8%', opacity: 0.2 }} />
      <div className="orb orb-cyan" style={{ width: 350, height: 350, bottom: '10%', right: '-5%', opacity: 0.2 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-label reveal mb-4">Our Work</div>
          <h2
            className="reveal"
            style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem,4vw,3.2rem)', color: '#fff', marginTop: '1rem', lineHeight: 1.2 }}
          >
            Portfolio That
            <br />
            <span className="gradient-text">Speaks For Itself</span>
          </h2>
          <p className="reveal mt-4" style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 540, margin: '1rem auto 0', lineHeight: 1.8 }}>
            A curated showcase of our finest digital creations across industries.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="reveal flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300"
              style={{
                background: active === cat ? 'linear-gradient(135deg, #6c63ff, #f72585)' : 'rgba(255,255,255,0.05)',
                color: active === cat ? '#fff' : 'rgba(255,255,255,0.55)',
                border: active === cat ? '1px solid transparent' : '1px solid rgba(255,255,255,0.08)',
                transform: active === cat ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((project, i) => (
            <div
              key={project.title}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                opacity: visible.includes(i) ? 1 : 0,
                transform: visible.includes(i) ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
                transition: 'opacity 0.5s ease, transform 0.5s ease',
                border: '1px solid rgba(255,255,255,0.07)',
                background: 'rgba(255,255,255,0.03)',
              }}
            >
              {/* Image */}
              <div className="portfolio-img h-52">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Overlay */}
              <div
                className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: 'linear-gradient(to top, rgba(7,7,26,0.98) 0%, rgba(7,7,26,0.7) 50%, rgba(7,7,26,0.2) 100%)' }}
              >
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-400">
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{ background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}35` }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.95rem', fontWeight: 700, color: '#fff', lineHeight: 1.3, marginBottom: '0.75rem' }}>
                    {project.title}
                  </h3>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full transition-all duration-300 hover:gap-3"
                    style={{ background: `${project.color}25`, color: project.color, border: `1px solid ${project.color}40` }}
                  >
                    View Project <FiExternalLink size={12} />
                  </a>
                </div>
              </div>

              {/* Category tag (always visible) */}
              <div className="absolute top-3 left-3">
                <span
                  className="px-2.5 py-1 rounded-full text-xs font-medium"
                  style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', color: 'rgba(255,255,255,0.8)', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  {project.category}
                </span>
              </div>

              {/* Corner dot */}
              <div
                className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full"
                style={{ background: project.color, boxShadow: `0 0 10px ${project.color}` }}
              />
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12 reveal">
          <a
            href="#"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-base"
          >
            <span>View Full Portfolio</span>
            <FiArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
