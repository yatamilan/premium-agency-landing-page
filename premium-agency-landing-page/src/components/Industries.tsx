import React, { useEffect, useRef } from 'react';
import { FiArrowRight } from 'react-icons/fi';

const industries = [
  {
    title: 'Restaurants & Food Delivery',
    desc: 'Mouthwatering digital menus, online ordering systems & food delivery platforms that boost sales.',
    img: 'https://images.pexels.com/photos/6605251/pexels-photo-6605251.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    gradient: 'from-orange-600 to-red-600',
    icon: '🍕',
    tag: 'Food & Dining',
  },
  {
    title: 'E-commerce Stores',
    desc: 'High-converting online stores with seamless checkout, product management & payment gateways.',
    img: 'https://images.pexels.com/photos/5632407/pexels-photo-5632407.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    gradient: 'from-blue-600 to-cyan-500',
    icon: '🛒',
    tag: 'E-commerce',
  },
  {
    title: 'Fashion & Clothing Brands',
    desc: 'Visually stunning lookbooks, trend-driven catalogs & fashion stores that captivate shoppers.',
    img: 'https://images.pexels.com/photos/16385809/pexels-photo-16385809.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    gradient: 'from-purple-600 to-pink-500',
    icon: '👗',
    tag: 'Fashion',
  },
  {
    title: 'Beauty & Skincare',
    desc: 'Elegant, premium digital experiences for beauty brands that convert visitors into loyal customers.',
    img: 'https://images.pexels.com/photos/5632324/pexels-photo-5632324.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    gradient: 'from-pink-500 to-rose-500',
    icon: '💄',
    tag: 'Beauty',
  },
  {
    title: 'Real Estate',
    desc: 'Property showcase platforms with virtual tours, lead generation & CRM integrations.',
    img: 'https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    gradient: 'from-teal-600 to-emerald-500',
    icon: '🏠',
    tag: 'Real Estate',
  },
  {
    title: 'Fitness & Gyms',
    desc: 'Membership portals, class scheduling, trainer profiles & fitness app development.',
    img: 'https://images.pexels.com/photos/7031705/pexels-photo-7031705.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    gradient: 'from-green-600 to-lime-500',
    icon: '💪',
    tag: 'Fitness',
  },
  {
    title: 'Photography & Events',
    desc: 'Portfolio galleries, event booking systems & client proofing platforms that wow your audience.',
    img: 'https://images.pexels.com/photos/33827641/pexels-photo-33827641.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    gradient: 'from-violet-600 to-purple-500',
    icon: '📷',
    tag: 'Photography',
  },
  {
    title: 'Healthcare & Clinics',
    desc: 'HIPAA-compliant websites, appointment booking, patient portals & telemedicine platforms.',
    img: 'https://images.pexels.com/photos/7722917/pexels-photo-7722917.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    gradient: 'from-sky-600 to-blue-500',
    icon: '🏥',
    tag: 'Healthcare',
  },
  {
    title: 'Education & Coaching',
    desc: 'LMS platforms, course marketplaces, coaching websites & interactive e-learning experiences.',
    img: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    gradient: 'from-yellow-500 to-orange-500',
    icon: '🎓',
    tag: 'Education',
  },
  {
    title: 'Local Small Businesses',
    desc: 'Affordable, impactful digital presence that helps small businesses compete and thrive locally.',
    img: 'https://images.pexels.com/photos/7563615/pexels-photo-7563615.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600',
    gradient: 'from-red-500 to-orange-500',
    icon: '🏪',
    tag: 'Local Business',
  },
];

const Industries: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          } else {
            entry.target.classList.remove('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '-50px 0px' }
    );

    const els = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="industries" ref={sectionRef} className="relative py-24 overflow-hidden" style={{ background: '#07071a' }}>
      {/* Background orbs */}
      <div className="orb orb-purple" style={{ width: 400, height: 400, top: '10%', right: '-5%', opacity: 0.3 }} />
      <div className="orb orb-pink" style={{ width: 300, height: 300, bottom: '5%', left: '-5%', opacity: 0.2 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label reveal mb-4">Industries We Serve</div>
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
            Powering Businesses
            <br />
            <span className="gradient-text">Across Every Industry</span>
          </h2>
          <p className="reveal mt-4" style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 560, margin: '1rem auto 0', lineHeight: 1.8 }}>
            No matter your niche, we have the expertise and tools to build digital solutions
            that elevate your brand and accelerate growth.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {industries.map((industry, i) => (
            <div
              key={industry.title}
              className="reveal-scale card-hover group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                transitionDelay: `${(i % 4) * 0.08}s`,
              }}
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={industry.img}
                  alt={industry.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(7,7,26,0.95) 0%, rgba(7,7,26,0.4) 50%, transparent 100%)' }}
                />
                {/* Tag */}
                <div
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold"
                  style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', color: 'rgba(255,255,255,0.8)', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  {industry.tag}
                </div>
                {/* Icon */}
                <div
                  className="absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-xl"
                  style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  {industry.icon}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3
                  className="font-bold mb-2 group-hover:text-purple-400 transition-colors duration-300"
                  style={{ fontFamily: 'Syne, sans-serif', fontSize: '0.95rem', color: '#fff', lineHeight: 1.3 }}
                >
                  {industry.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem', lineHeight: 1.7 }}>
                  {industry.desc}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 mt-4 text-xs font-semibold transition-all duration-300 group-hover:gap-3"
                  style={{ color: '#6c63ff' }}
                >
                  Learn More <FiArrowRight size={13} />
                </a>
              </div>

              {/* Hover gradient border */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{ boxShadow: 'inset 0 0 0 1px rgba(108,99,255,0.4)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
