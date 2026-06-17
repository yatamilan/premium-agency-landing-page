import React, { useEffect, useState } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Industries from './components/Industries';
import Services from './components/Services';
import TechBanner from './components/TechBanner';
import Portfolio from './components/Portfolio';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';
import MapSection from './components/MapSection';
import WhyUs from './components/WhyUs';
import CTABanner from './components/CTABanner';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [loaderHidden, setLoaderHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaderHidden(true);
      document.body.style.overflow = 'auto';
    }, 2200);
    document.body.style.overflow = 'hidden';
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Loader hidden={loaderHidden} />
      <div
        style={{
          opacity: loaderHidden ? 1 : 0,
          transform: loaderHidden ? 'translateY(0)' : 'translateY(10px)',
          transition: 'opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s',
        }}
      >
        <Navbar />
        <main>
          <Hero />
          <Industries />
          <Services />
          <TechBanner />
          <Portfolio />
          <Stats />
          <Testimonials />
          <WhyUs />
          <CTABanner />
          <MapSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default App;
