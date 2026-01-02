
import React from 'react';
import { CITIES } from '../constants';

const ServiceAreas: React.FC = () => {
  return (
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-4xl font-extrabold mb-4">We Come To You</h2>
      <p className="text-blue-100 max-w-2xl mx-auto mb-16 text-lg">
        Based in Wichita, we provide mobile service to all surrounding communities. No shipping, no waiting for a check. Just cash today.
      </p>
      
      <div className="flex flex-wrap justify-center gap-3">
        {CITIES.map((city, idx) => (
          <div key={idx} className="bg-blue-800/50 backdrop-blur-sm border border-blue-700 px-6 py-3 rounded-2xl hover:bg-blue-700 transition-colors text-lg font-semibold">
            {city.name}, KS
          </div>
        ))}
      </div>

      <div className="mt-20 max-w-3xl mx-auto bg-white/10 backdrop-blur-md rounded-[2rem] p-8 md:p-12 border border-white/20">
        <h3 className="text-2xl font-bold mb-6 italic">Help Your Neighbors</h3>
        <p className="text-blue-50 text-lg leading-relaxed mb-6">
          We are a local organization search of extra test strips that would otherwise go to waste. 
          Our services help provide diabetic care to the under and uninsured in our Kansas community.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-white/5 p-4 rounded-xl">
            <h4 className="font-bold text-red-400 mb-1 italic">Gestational Diabetes</h4>
            <p className="text-xs text-blue-100 opacity-80">Supplies left over after pregnancy.</p>
          </div>
          <div className="bg-white/5 p-4 rounded-xl">
             <h4 className="font-bold text-red-400 mb-1 italic">Prescription Change</h4>
             <p className="text-xs text-blue-100 opacity-80">Doctor switched your brand.</p>
          </div>
          <div className="bg-white/5 p-4 rounded-xl">
             <h4 className="font-bold text-red-400 mb-1 italic">Lifestyle Change</h4>
             <p className="text-xs text-blue-100 opacity-80">Managing diabetes differently now.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceAreas;
