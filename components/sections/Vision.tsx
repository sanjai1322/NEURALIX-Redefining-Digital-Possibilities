
import React from 'react';

export const Vision: React.FC = () => {
  return (
    <section id="vision" className="py-20 md:py-32 bg-gray-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        <div className="relative">
          <div className="absolute -top-10 -left-10 w-48 h-48 md:w-64 md:h-64 bg-[#ff3c00]/5 blur-[80px] md:blur-[100px] rounded-full"></div>
          <h2 className="text-[#ff3c00] font-space font-bold tracking-[0.2em] text-[10px] md:text-xs uppercase mb-4">Our Vision</h2>
          <h3 className="text-white text-3xl md:text-5xl lg:text-6xl font-serif italic mb-6 md:mb-8 leading-tight">
            "Simplify complexity until only the beauty remains."
          </h3>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 font-inter max-w-xl">
            Technology should be invisible. The most powerful tools don't announce themselves; they enable. 
            We are building a future where the boundary between idea and execution is non-existent.
          </p>
          <div className="flex items-center space-x-6">
            <div className="w-12 h-px bg-gray-800 hidden md:block"></div>
            <div>
              <p className="text-white font-bold text-xl md:text-2xl font-space">Alexei Vance</p>
              <p className="text-gray-500 font-space text-xs md:text-sm tracking-widest uppercase">Founder & Creative Lead</p>
            </div>
          </div>
        </div>
        
        <div className="relative group mt-8 lg:mt-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#ff3c00]/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <div className="relative overflow-hidden rounded-2xl border border-gray-800 aspect-[4/3] md:aspect-auto">
            <img 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop" 
              alt="Advanced Technology Substrate" 
              className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000"
            />
          </div>
          
          {/* Location Badge - Adjusted for mobile */}
          <div className="absolute -bottom-4 -right-2 md:-bottom-6 md:-right-6 p-4 md:p-6 bg-gray-900/90 border border-gray-800 rounded-xl backdrop-blur-md shadow-2xl animate-float">
            <p className="text-[#ff3c00] font-bold font-space text-[10px] tracking-widest uppercase mb-1">Established 2024</p>
            <p className="text-white text-lg md:text-xl font-bold font-space">San Francisco</p>
          </div>
        </div>
      </div>
    </section>
  );
};
