
import React from 'react';
import { PHONE_NUMBER, FB_RECOMMENDATION } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-grid">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-blue-100 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-10 left-[-5%] w-[300px] h-[300px] bg-red-50 rounded-full blur-3xl opacity-50"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6 border border-blue-100">
            <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
            Serving Wichita & Surrounding Areas
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-[1.1] mb-8">
            Turn Your Unused <br />
            <span className="text-red-600 uppercase">Diabetic Supplies</span> into Cash
          </h1>
          
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            We buy unused, unopened diabetic test strips and sensors. 
            <strong> We drive to you</strong> and pay cash on the spot. 
            Fast, local, and reliable service.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a 
              href="tel:3162044111"
              className="w-full sm:w-auto bg-red-600 text-white text-xl px-12 py-5 rounded-2xl font-bold hover:bg-red-700 transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3"
            >
              Call or Text: {PHONE_NUMBER}
            </a>
            <a 
              href="#contact"
              className="w-full sm:w-auto bg-white text-gray-900 border-2 border-gray-200 text-xl px-12 py-5 rounded-2xl font-bold hover:border-red-600 hover:text-red-600 transition-all shadow-lg hover:-translate-y-1 flex items-center justify-center"
            >
              Get Paid Today
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 text-gray-500 font-medium">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(i => (
                <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span>{FB_RECOMMENDATION}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
