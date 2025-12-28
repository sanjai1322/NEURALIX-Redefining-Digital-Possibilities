
import React from 'react';

const StatItem: React.FC<{ label: string; value: string; index: number }> = ({ label, value, index }) => (
  <div className="text-center group perspective-1000 py-4">
    <div className="relative inline-block card-3d">
      <h3 className="text-white text-3xl sm:text-4xl md:text-6xl font-space font-bold mb-1 md:mb-2 tracking-tighter group-hover:text-[#ff3c00] transition-colors duration-500">
        {value}
      </h3>
      <div className="absolute -inset-2 bg-[#ff3c00]/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-full -z-10"></div>
    </div>
    <p className="text-gray-500 text-[8px] md:text-[10px] uppercase tracking-[0.3em] font-space font-bold group-hover:text-gray-300 transition-colors">
      {label}
    </p>
    
    <div className="mt-3 flex justify-center">
      <div className="w-1 h-1 rounded-full bg-gray-800 group-hover:bg-[#ff3c00] group-hover:scale-[2] transition-all duration-500"></div>
    </div>
  </div>
);

export const Stats: React.FC = () => {
  const stats = [
    { label: 'Network Uptime', value: '99.9%' },
    { label: 'Active Neurons', value: '1.2M' },
    { label: 'Sync Speed', value: '450k/s' },
    { label: 'Protocols', value: '12k+' },
  ];

  return (
    <section className="py-12 md:py-20 border-y border-white/5 bg-gray-950/50 backdrop-blur-sm relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.015] pointer-events-none select-none overflow-hidden">
        <span className="text-[15vw] font-black font-space whitespace-nowrap">NEURAL INFRASTRUCTURE</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 md:gap-12 relative z-10">
        {stats.map((stat, i) => (
          <StatItem 
            key={stat.label} 
            index={i}
            label={stat.label} 
            value={stat.value} 
          />
        ))}
      </div>
    </section>
  );
};
