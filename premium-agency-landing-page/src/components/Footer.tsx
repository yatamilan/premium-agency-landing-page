import React from 'react';
import {
  FiTwitter, FiLinkedin, FiInstagram, FiGithub,
  FiYoutube, FiArrowRight, FiMail, FiPhone,
} from 'react-icons/fi';

const footerLinks = {
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Our Team', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Press Kit', href: '#' },
  ],
  Services: [
    { label: 'Website Development', href: '#services' },
    { label: 'E-commerce', href: '#services' },
    { label: 'Mobile Apps', href: '#services' },
    { label: 'SEO Optimization', href: '#services' },
    { label: 'UI/UX Design', href: '#services' },
  ],
  Industries: [
    { label: 'Restaurants', href: '#industries' },
    { label: 'Healthcare', href: '#industries' },
    { label: 'Real Estate', href: '#industries' },
    { label: 'Education', href: '#industries' },
    { label: 'E-commerce', href: '#industries' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms & Conditions', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'Refund Policy', href: '#' },
    { label: 'GDPR', href: '#' },
  ],
};

const socials = [
  { icon: <FiTwitter size={18} />, href: '#', label: 'Twitter', color: '#1da1f2' },
  { icon: <FiLinkedin size={18} />, href: '#', label: 'LinkedIn', color: '#0077b5' },
  { icon: <FiInstagram size={18} />, href: '#', label: 'Instagram', color: '#e1306c' },
  { icon: <FiGithub size={18} />, href: '#', label: 'GitHub', color: '#6e40c9' },
  { icon: <FiYoutube size={18} />, href: '#', label: 'YouTube', color: '#ff0000' },
];

const Footer: React.FC = () => {
  const handleScroll = (href: string) => {
    if (href.startsWith('#') && href.length > 1) {
      const el = document.getElementById(href.replace('#', ''));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="footer"
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0a0a1a 0%, #05050f 100%)', borderTop: '1px solid rgba(108,99,255,0.12)' }}
    >
      {/* Top section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-5">
              <div
                style={{
                  width: 40,
                  height: 40,
                  background: 'linear-gradient(135deg, #6c63ff, #f72585)',
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.1rem',
                  fontWeight: 800,
                  fontFamily: 'Syne, sans-serif',
                  boxShadow: '0 4px 20px rgba(108,99,255,0.4)',
                }}
              >
                H
              </div>
              <span
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontWeight: 800,
                  fontSize: '1.3rem',
                  background: 'linear-gradient(135deg, #6c63ff, #f72585)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                HiFi_CodeIT
              </span>
            </div>

            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.88rem', lineHeight: 1.8, marginBottom: '1.5rem', maxWidth: 280 }}>
              Premium digital agency crafting exceptional web experiences that drive growth and elevate brands worldwide.
            </p>

            {/* Contact info */}
            <div className="space-y-2 mb-6">
              <a href="mailto:hello@hificodeit.com" className="flex items-center gap-2 transition-colors hover:text-purple-400" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
                <FiMail size={14} style={{ color: '#6c63ff' }} />
                hello@hificodeit.com
              </a>
              <a href="tel:+18884243248" className="flex items-center gap-2 transition-colors hover:text-purple-400" style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
                <FiPhone size={14} style={{ color: '#6c63ff' }} />
                +1 (888) 424-3248
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.55)' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = `${s.color}20`;
                    (e.currentTarget as HTMLElement).style.borderColor = `${s.color}50`;
                    (e.currentTarget as HTMLElement).style.color = s.color;
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
                    (e.currentTarget as HTMLElement).style.boxShadow = `0 8px 20px ${s.color}30`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
                    (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.55)';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section} className="lg:col-span-1">
              <h4
                style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.95rem', marginBottom: '1.2rem' }}
              >
                {section}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); handleScroll(link.href); }}
                      className="group flex items-center gap-1.5 transition-all duration-300 hover:gap-2.5"
                      style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem' }}
                      onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = '#6c63ff'}
                      onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.45)'}
                    >
                      <FiArrowRight size={11} style={{ opacity: 0, transition: 'opacity 0.2s' }} className="group-hover:opacity-100" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div
          className="mt-12 p-6 rounded-2xl"
          style={{ background: 'rgba(108,99,255,0.08)', border: '1px solid rgba(108,99,255,0.2)' }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', fontSize: '1rem', marginBottom: 4 }}>
                Stay Updated with HiFi_CodeIT
              </h4>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.83rem' }}>
                Subscribe for digital marketing tips, case studies, and agency news.
              </p>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="form-input px-4 py-2.5 text-sm flex-1 sm:w-52"
              />
              <button className="btn-primary px-5 py-2.5 text-sm whitespace-nowrap flex-shrink-0">
                <span>Subscribe</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>
            © {new Date().getFullYear()} <span style={{ color: 'rgba(108,99,255,0.8)' }}>HiFi_CodeIT</span>. All rights reserved. Built with ❤️
          </p>
          <div className="flex items-center gap-4">
            {['Privacy Policy', 'Terms', 'Cookies'].map((item) => (
              <a
                key={item}
                href="#"
                style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = '#6c63ff'}
                onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.3)'}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full flex items-center justify-center z-40 transition-all duration-300 hover:scale-110"
        style={{
          background: 'linear-gradient(135deg, #6c63ff, #f72585)',
          boxShadow: '0 8px 25px rgba(108,99,255,0.4)',
        }}
        aria-label="Back to top"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;
