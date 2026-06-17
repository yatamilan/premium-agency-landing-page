import React, { useEffect, useRef, useState } from 'react';
import { FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi';

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const services = [
  'Website Development',
  'Landing Page',
  'E-commerce Development',
  'Mobile App',
  'SEO Optimization',
  'Digital Marketing',
  'Branding',
  'UI/UX Design',
  'Other',
];

const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', service: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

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

  const validate = (data: FormState): FormErrors => {
    const e: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) e.name = 'Name must be at least 2 characters.';
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Please enter a valid email address.';
    if (data.phone && !/^[\+]?[0-9\s\-\(\)]{7,}$/.test(data.phone)) e.phone = 'Please enter a valid phone number.';
    if (!data.message.trim() || data.message.trim().length < 20) e.message = 'Message must be at least 20 characters.';
    return e;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const newErrors = validate({ ...form, [name]: value });
      setErrors(prev => ({ ...prev, [name]: newErrors[name as keyof FormErrors] }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const newErrors = validate(form);
    setErrors(prev => ({ ...prev, [name]: newErrors[name as keyof FormErrors] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched: Record<string, boolean> = {};
    Object.keys(form).forEach(k => allTouched[k] = true);
    setTouched(allTouched);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', service: '', message: '' });
      setTouched({});
      setTimeout(() => setSubmitted(false), 5000);
    }, 1800);
  };

  const getFieldClass = (field: keyof FormErrors) => {
    if (!touched[field]) return 'form-input';
    if (errors[field]) return 'form-input invalid';
    return 'form-input valid';
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #07071a 0%, #0a0a1a 100%)' }}
    >
      <div className="orb orb-purple" style={{ width: 500, height: 500, top: '5%', left: '-8%', opacity: 0.25 }} />
      <div className="orb orb-pink" style={{ width: 400, height: 400, bottom: '5%', right: '-8%', opacity: 0.2 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-label reveal mb-4">Let's Work Together</div>
          <h2
            className="reveal"
            style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem,4vw,3.2rem)', color: '#fff', marginTop: '1rem', lineHeight: 1.2 }}
          >
            Start Your Digital
            <br />
            <span className="gradient-text">Transformation Today</span>
          </h2>
          <p className="reveal mt-4" style={{ color: 'rgba(255,255,255,0.55)', maxWidth: 520, margin: '1rem auto 0', lineHeight: 1.8 }}>
            Tell us about your project. Our team will get back to you within 24 hours with a custom proposal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left info */}
          <div className="lg:col-span-2 reveal-left space-y-6">
            <div
              className="p-6 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: '#fff', fontSize: '1.2rem', marginBottom: '1rem' }}>
                Why Contact Us?
              </h3>
              <ul className="space-y-3">
                {[
                  'Free project consultation & quote',
                  'Response within 24 business hours',
                  '100% NDA-protected communication',
                  'Flexible engagement models',
                  'Global timezone support',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)' }}>
                      <FiCheck size={12} color="#10b981" />
                    </div>
                    <span style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.88rem' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick links */}
            <div
              className="p-6 rounded-2xl"
              style={{ background: 'rgba(108,99,255,0.08)', border: '1px solid rgba(108,99,255,0.2)' }}
            >
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                Quick Contact
              </div>
              <div style={{ color: '#fff', fontWeight: 600, marginBottom: 4 }}>📧 hello@hificodeit.com</div>
              <div style={{ color: '#fff', fontWeight: 600, marginBottom: 12 }}>📞 +1 (888) 424-3248</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.82rem' }}>Mon–Fri 9AM–6PM PST</div>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: '🔒', label: 'SSL Secure' },
                { icon: '⚡', label: 'Fast Reply' },
                { icon: '🌍', label: 'Global' },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className="text-center p-3 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div className="text-2xl mb-1">{badge.icon}</div>
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.72rem', fontWeight: 500 }}>{badge.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 reveal-right">
            <div
              className="relative p-8 rounded-3xl"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)' }}
            >
              {/* Success message */}
              {submitted && (
                <div
                  className="absolute inset-0 rounded-3xl flex flex-col items-center justify-center z-20"
                  style={{ background: 'rgba(7,7,26,0.97)', backdropFilter: 'blur(20px)' }}
                >
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5" style={{ background: 'rgba(16,185,129,0.15)', border: '2px solid #10b981' }}>
                    <FiCheck size={36} color="#10b981" />
                  </div>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#fff', fontSize: '1.4rem', marginBottom: '0.5rem' }}>Message Sent!</h3>
                  <p style={{ color: 'rgba(255,255,255,0.55)', textAlign: 'center', maxWidth: 280, lineHeight: 1.7 }}>
                    Thank you for reaching out. We'll get back to you within 24 hours!
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Row 1: Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem', fontWeight: 500, display: 'block', marginBottom: 6 }}>
                      Full Name *
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="John Smith"
                      className={getFieldClass('name')}
                      style={{ padding: '12px 16px', fontSize: '0.9rem' }}
                    />
                    {touched.name && errors.name && (
                      <div className="flex items-center gap-1.5 mt-1.5" style={{ color: '#ef4444', fontSize: '0.78rem' }}>
                        <FiAlertCircle size={12} /> {errors.name}
                      </div>
                    )}
                  </div>
                  <div>
                    <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem', fontWeight: 500, display: 'block', marginBottom: 6 }}>
                      Email Address *
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="john@company.com"
                      className={getFieldClass('email')}
                      style={{ padding: '12px 16px', fontSize: '0.9rem' }}
                    />
                    {touched.email && errors.email && (
                      <div className="flex items-center gap-1.5 mt-1.5" style={{ color: '#ef4444', fontSize: '0.78rem' }}>
                        <FiAlertCircle size={12} /> {errors.email}
                      </div>
                    )}
                  </div>
                </div>

                {/* Row 2: Phone + Service */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem', fontWeight: 500, display: 'block', marginBottom: 6 }}>
                      Phone Number
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="+1 (555) 000-0000"
                      className={getFieldClass('phone')}
                      style={{ padding: '12px 16px', fontSize: '0.9rem' }}
                    />
                    {touched.phone && errors.phone && (
                      <div className="flex items-center gap-1.5 mt-1.5" style={{ color: '#ef4444', fontSize: '0.78rem' }}>
                        <FiAlertCircle size={12} /> {errors.phone}
                      </div>
                    )}
                  </div>
                  <div>
                    <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem', fontWeight: 500, display: 'block', marginBottom: 6 }}>
                      Service Needed
                    </label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="form-input"
                      style={{ padding: '12px 16px', fontSize: '0.9rem', appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='rgba(255,255,255,0.3)' stroke-width='2' fill='none'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center' }}
                    >
                      <option value="" style={{ background: '#0a0a1a' }}>Select a service</option>
                      {services.map(s => (
                        <option key={s} value={s} style={{ background: '#0a0a1a' }}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.82rem', fontWeight: 500, display: 'block', marginBottom: 6 }}>
                    Project Details *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Tell us about your project, goals, timeline, and budget..."
                    rows={5}
                    className={getFieldClass('message')}
                    style={{ padding: '12px 16px', fontSize: '0.9rem', resize: 'vertical', minHeight: 120 }}
                  />
                  {touched.message && errors.message && (
                    <div className="flex items-center gap-1.5 mt-1.5" style={{ color: '#ef4444', fontSize: '0.78rem' }}>
                      <FiAlertCircle size={12} /> {errors.message}
                    </div>
                  )}
                  <div style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.75rem', textAlign: 'right', marginTop: 4 }}>
                    {form.message.length} / 20+ characters
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full py-4 text-base flex items-center justify-center gap-3"
                  style={{ opacity: loading ? 0.85 : 1 }}
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <FiSend size={18} />
                    </>
                  )}
                </button>

                <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', textAlign: 'center', lineHeight: 1.6 }}>
                  🔒 Your information is 100% secure. We never share your data.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
