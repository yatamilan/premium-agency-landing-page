import React, { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, LuxeStyle Fashion',
    img: 'https://images.pexels.com/photos/33680700/pexels-photo-33680700.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=200&w=200',
    review: 'HiFi_CodeIT completely transformed our online presence. Our e-commerce sales increased by 340% within just 3 months of launching our new website. The team was professional, creative, and delivered beyond expectations.',
    stars: 5,
    company: 'LuxeStyle Fashion',
    metric: '340% Sales Increase',
  },
  {
    name: 'Marcus Williams',
    role: 'Founder, IronGym Fitness',
    img: 'https://images.pexels.com/photos/7752822/pexels-photo-7752822.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=200&w=200',
    review: 'The membership portal they built for us is absolutely phenomenal. Our sign-ups doubled in the first month, and our members love the seamless class booking experience. Truly world-class development team.',
    stars: 5,
    company: 'IronGym Fitness',
    metric: '2x Member Sign-ups',
  },
  {
    name: 'Emily Chen',
    role: 'Director, PrimeCare Health',
    img: 'https://images.pexels.com/photos/34761515/pexels-photo-34761515.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=200&w=200',
    review: 'As a healthcare provider, we needed a HIPAA-compliant platform that patients could trust. HiFi_CodeIT delivered a stunning telemedicine portal that our patients absolutely love. Outstanding work!',
    stars: 5,
    company: 'PrimeCare Health',
    metric: '85% Patient Retention',
  },
  {
    name: 'David Rodriguez',
    role: 'Owner, FoodieRush Delivery',
    img: 'https://images.pexels.com/photos/35490803/pexels-photo-35490803.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=200&w=200',
    review: 'We went from zero online orders to 500+ daily orders in just 6 weeks after our new platform launched. The real-time tracking and intuitive ordering system is exactly what our business needed to scale.',
    stars: 5,
    company: 'FoodieRush Delivery',
    metric: '500+ Daily Orders',
  },
  {
    name: 'Priya Sharma',
    role: 'Principal, EduVerse Academy',
    img: 'https://images.pexels.com/photos/7752822/pexels-photo-7752822.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=200&w=200',
    review: 'The LMS platform HiFi_CodeIT built has revolutionized how we deliver education. Student engagement is up 200%, course completion rates have improved dramatically, and our instructors love the interface.',
    stars: 5,
    company: 'EduVerse Academy',
    metric: '200% Engagement Boost',
  },
];

const StarRating: React.FC<{ count: number }> = ({ count }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className="star text-lg">{i < count ? '★' : '☆'}</span>
    ))}
  </div>
);

const Testimonials: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const goTo = (index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrent(index);
      setIsAnimating(false);
    }, 300);
  };

  const prev = () => goTo((current - 1 + testimonials.length) % testimonials.length);
  const next = () => goTo((current + 1) % testimonials.length);

  useEffect(() => {
    autoPlayRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(autoPlayRef.current);
  }, []);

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

  const displayed = [
    testimonials[(current - 1 + testimonials.length) % testimonials.length],
    testimonials[current],
    testimonials[(current + 1) % testimonials.length],
  ];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a0a1a 0%, #07071a 100%)' }}
    >
      <div className="orb orb-pink" style={{ width: 400, height: 400, top: '10%', right: '-5%', opacity: 0.2 }} />
      <div className="orb orb-cyan" style={{ width: 300, height: 300, bottom: '10%', left: '-5%', opacity: 0.15 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label reveal mb-4">Client Stories</div>
          <h2
            className="reveal"
            style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem,4vw,3.2rem)', color: '#fff', marginTop: '1rem', lineHeight: 1.2 }}
          >
            What Our Clients
            <br />
            <span className="gradient-text">Say About Us</span>
          </h2>
        </div>

        {/* Featured Testimonial */}
        <div className="max-w-4xl mx-auto mb-12 reveal-scale">
          <div
            className="relative p-8 md:p-12 rounded-3xl overflow-hidden"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(20px)',
              opacity: isAnimating ? 0 : 1,
              transform: isAnimating ? 'scale(0.98)' : 'scale(1)',
              transition: 'opacity 0.3s ease, transform 0.3s ease',
            }}
          >
            {/* Quote mark */}
            <div
              className="absolute top-6 right-8 text-8xl font-serif leading-none select-none"
              style={{ color: 'rgba(108,99,255,0.1)', fontFamily: 'Georgia, serif' }}
            >
              "
            </div>

            {/* Metric badge */}
            <div
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full"
              style={{ background: 'rgba(108,99,255,0.15)', border: '1px solid rgba(108,99,255,0.3)' }}
            >
              <span style={{ color: '#6c63ff', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '1px' }}>
                🏆 {testimonials[current].metric}
              </span>
            </div>

            {/* Review text */}
            <p
              style={{
                fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                color: 'rgba(255,255,255,0.8)',
                lineHeight: 1.9,
                marginBottom: '2rem',
                fontStyle: 'italic',
              }}
            >
              "{testimonials[current].review}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              <img
                src={testimonials[current].img}
                alt={testimonials[current].name}
                className="w-14 h-14 rounded-full object-cover"
                style={{ border: '2px solid rgba(108,99,255,0.4)' }}
              />
              <div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', fontSize: '1rem' }}>
                  {testimonials[current].name}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
                  {testimonials[current].role}
                </div>
                <StarRating count={testimonials[current].stars} />
              </div>
            </div>

            {/* Bottom gradient */}
            <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #6c63ff, #f72585, transparent)' }} />
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
          >
            <FiChevronLeft size={20} />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? 24 : 8,
                  height: 8,
                  background: i === current ? 'linear-gradient(90deg, #6c63ff, #f72585)' : 'rgba(255,255,255,0.2)',
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}
          >
            <FiChevronRight size={20} />
          </button>
        </div>

        {/* Mini cards row */}
        <div className="hidden lg:grid grid-cols-3 gap-4 mt-12 max-w-3xl mx-auto">
          {displayed.map((t, i) => (
            <div
              key={i}
              onClick={() => goTo(i === 0 ? (current - 1 + testimonials.length) % testimonials.length : i === 2 ? (current + 1) % testimonials.length : current)}
              className="p-4 rounded-xl cursor-pointer transition-all duration-300"
              style={{
                background: i === 1 ? 'rgba(108,99,255,0.12)' : 'rgba(255,255,255,0.02)',
                border: i === 1 ? '1px solid rgba(108,99,255,0.3)' : '1px solid rgba(255,255,255,0.05)',
                opacity: i === 1 ? 1 : 0.5,
                transform: i === 1 ? 'scale(1.02)' : 'scale(1)',
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-8 h-8 rounded-full object-cover"
                  style={{ border: '1px solid rgba(108,99,255,0.3)' }}
                />
                <div>
                  <div style={{ color: '#fff', fontSize: '0.8rem', fontWeight: 600 }}>{t.name}</div>
                  <StarRating count={t.stars} />
                </div>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.72rem', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {t.review}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
