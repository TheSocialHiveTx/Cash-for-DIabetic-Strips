
import React from 'react';
import { BRANDS } from '../constants';

const Brands: React.FC = () => {
  return (
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">What We Buy</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          We primarily buy the following brands. Boxes must be factory sealed and unexpired (10+ months out is best).
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
        {BRANDS.map((brand, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
            <div className="w-20 h-20 mb-4 rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center">
               <img src={brand.image} alt={brand.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all" />
            </div>
            <span className="font-bold text-gray-800 text-sm">{brand.name}</span>
            <span className="text-xs text-gray-400 capitalize">{brand.category.replace('-', ' ')}</span>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-red-600 rounded-3xl p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h3 className="text-3xl font-bold mb-2">Have something else?</h3>
          <p className="text-red-100 text-lg">We buy many other brands and continuous glucose monitoring systems (CGMs). Ask Jack!</p>
        </div>
        <a 
          href="tel:3162044111"
          className="bg-white text-red-600 px-8 py-4 rounded-2xl font-black text-xl hover:bg-gray-100 transition-colors whitespace-nowrap shadow-lg"
        >
          Check My Brand
        </a>
      </div>
    </div>
  );
};

export default Brands;
