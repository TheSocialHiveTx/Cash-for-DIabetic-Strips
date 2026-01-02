
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Brands from './components/Brands';
import Features from './components/Features';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ServiceAreas from './components/ServiceAreas';
import { PHONE_NUMBER } from './constants';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const phoneDigits = PHONE_NUMBER.replace(/\D/g, '');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white selection:bg-blue-100">
      <Navbar scrolled={scrolled} />
      
      <main className="pb-20 md:pb-0">
        <Hero />
        
        <div id="how-it-works">
          <Features />
        </div>

        <div id="brands" className="bg-gray-50 py-20">
          <Brands />
        </div>

        <div id="areas" className="bg-blue-900 py-20 text-white">
          <ServiceAreas />
        </div>

        <div id="contact" className="py-20">
          <ContactSection />
        </div>
      </main>

      <Footer />

      {/* Sticky Flashing CTA Button */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 pointer-events-none md:p-6 lg:p-8 flex justify-center lg:justify-end">
        <a 
          href={`tel:${phoneDigits}`}
          className="pointer-events-auto animate-pulse-red bg-red-600 text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 font-black text-lg md:text-xl uppercase transition-transform active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
          Get Cash Now: {PHONE_NUMBER}
        </a>
      </div>
    </div>
  );
};

export default App;
