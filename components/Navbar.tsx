
import React from 'react';
import { PHONE_NUMBER } from '../constants';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const phoneDigits = PHONE_NUMBER.replace(/\D/g, '');

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center text-white font-black text-2xl italic shadow-md shrink-0">
            C
          </div>
          <span className="font-extrabold text-lg md:text-xl text-gray-900 tracking-tight uppercase leading-none">
            Cash for Diabetic <br className="md:hidden" /> Test Strips
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-8">
          <a href="#how-it-works" className="font-semibold text-gray-700 hover:text-red-600 transition-colors">How It Works</a>
          <a href="#brands" className="font-semibold text-gray-700 hover:text-red-600 transition-colors">What We Buy</a>
          <a href="#areas" className="font-semibold text-gray-700 hover:text-red-600 transition-colors">Service Areas</a>
          
          <div className="flex items-center gap-3">
            <a 
              href={`tel:${phoneDigits}`}
              className="bg-red-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-red-700 transition-all shadow-lg hover:shadow-red-200 flex items-center gap-2 whitespace-nowrap"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Call or Text Now
            </a>
            <span className="font-bold text-gray-900 hidden xl:block">{PHONE_NUMBER}</span>
          </div>
        </div>
        
        {/* Mobile Call Icon */}
        <a href={`tel:${phoneDigits}`} className="lg:hidden text-red-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
