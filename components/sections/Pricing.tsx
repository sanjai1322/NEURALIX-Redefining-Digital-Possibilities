
import React from 'react';
import { Check } from 'lucide-react';

const PriceCard: React.FC<{ tier: string; price: string; features: string[]; popular?: boolean; delay: number }> = ({ 
  tier, price, features, popular, delay 
}) => (
  <div 
    className={`p-8 rounded-2xl transition-all duration-700 relative overflow-hidden flex flex-col h-full ${
      popular 
        ? 'bg-gray-900 border-[#ff3c00]/40 border-2 scale-105 z-10 shadow-[0_20px_50px_rgba(255,60,0,0.15)]' 
        : 'glass border-white/5 hover:border-white/20'
    }`}
    style={{ transitionDelay: `${delay}ms` }}
  >
    {popular && (
      <>
        {/* Continuous Energy Line Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ff3c00]/5 to-transparent -translate-x-full animate-shimmer pointer-events-none"></div>
        <span className="absolute top-0 right-0 bg-[#ff3c00] text-white px-4 py-1 rounded-bl-xl text-[10px] font-black uppercase tracking-widest shadow-xl">
          MOST ADOPTED
        </span>
      </>
    )}
    
    <h3 className="text-gray-400 font-space font-medium mb-4 text-xs tracking-[0.2em] uppercase">{tier}</h3>
    <div className="flex items-baseline space-x-2 mb-8">
      <span className="text-white text-5xl font-bold font-space tracking-tighter">{price}</span>
      {price !== 'Custom' && <span className="text-gray-500 font-space text-sm">/mo</span>}
    </div>
    
    <ul className="space-y-4 mb-10 flex-grow">
      {features.map((f, i) => (
        <li key={i} className="flex items-start space-x-3 text-gray-300 group/item">
          <div className="mt-1 w-4 h-4 rounded-full bg-[#ff3c00]/10 flex items-center justify-center group-hover/item:bg-[#ff3c00] transition-colors duration-300">
            <Check size={10} className="text-[#ff3c00] group-hover/item:text-white" />
          </div>
          <span className="text-sm font-inter group-hover/item:text-white transition-colors">{f}</span>
        </li>
      ))}
    </ul>
    
    <button className={`w-full py-4 rounded-xl font-space font-black tracking-widest text-xs uppercase transition-all duration-500 ${
      popular 
        ? 'bg-white text-black hover:bg-[#ff3c00] hover:text-white shadow-xl' 
        : 'bg-gray-800 text-white hover:bg-gray-700'
    }`}>
      Initiate {tier} Plan
    </button>
  </div>
);

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-32 bg-gray-950 relative overflow-hidden">
      {/* Background Neural Grid Simulation */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-white text-4xl md:text-6xl font-space font-bold mb-6 tracking-tighter">
            Architected for <span className="text-[#ff3c00]">any scale.</span>
          </h2>
          <p className="text-gray-400 text-lg font-space">Transparent infrastructure costs. No legacy constraints.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <PriceCard 
            delay={0}
            tier="Explorer" 
            price="$0" 
            features={['5 Active Projects', 'Community Support', 'Basic Observability', 'Standard Edge Speed']} 
          />
          <PriceCard 
            delay={200}
            tier="Pioneer" 
            price="$29" 
            popular
            features={['Unlimited Projects', 'Priority Support', 'Full AI Pipeline Access', 'Global Edge Priority', 'Custom Domains', 'Neural Sync Support']} 
          />
          <PriceCard 
            delay={400}
            tier="Architect" 
            price="Custom" 
            features={['Dedicated Infrastructure', 'SLA Guarantees', 'On-premise Deployment', 'Custom Security Audit', '24/7 Global Phone Support']} 
          />
        </div>
      </div>
    </section>
  );
};
