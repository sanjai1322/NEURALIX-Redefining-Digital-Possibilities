
import React from 'react';
import { Zap, Shield, Layout, Cpu, Globe, BarChart3 } from 'lucide-react';

const FeatureCard: React.FC<{ icon: any; title: string; desc: string; index: number }> = ({ icon: Icon, title, desc, index }) => (
  <div 
    className="relative p-8 rounded-2xl glass border border-white/5 hover:border-[#ff3c00]/40 transition-all duration-500 group overflow-hidden"
    style={{ transitionDelay: `${index * 100}ms` }}
  >
    {/* Animated Scan Line */}
    <div className="scan-line"></div>
    
    <div className="w-12 h-12 bg-gray-900 border border-white/5 rounded-lg flex items-center justify-center mb-6 text-[#ff3c00] group-hover:bg-[#ff3c00] group-hover:text-white group-hover:animate-neuralPulse transition-all duration-500">
      <Icon size={24} />
    </div>
    
    <h3 className="text-white text-xl font-space font-bold mb-3 group-hover:translate-x-1 transition-transform">{title}</h3>
    <p className="text-gray-400 font-inter leading-relaxed text-sm group-hover:text-gray-300 transition-colors">{desc}</p>
    
    {/* Subtle bottom accent line */}
    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#ff3c00] to-transparent group-hover:w-full transition-all duration-700"></div>
  </div>
);

export const Features: React.FC = () => {
  const features = [
    { icon: Zap, title: "Instant Propagation", desc: "Our edge nodes ensure your data is where your users are, before they even ask for it." },
    { icon: Shield, title: "Adaptive Security", desc: "Military-grade encryption that evolves with every interaction, protecting your assets 24/7." },
    { icon: Layout, title: "Dynamic Composables", desc: "Building blocks designed to be moved, scaled, and transformed without breaking logic." },
    { icon: Cpu, title: "Neural Processing", desc: "Leverage integrated AI pipelines directly at the edge for real-time personalization." },
    { icon: Globe, title: "Global Infrastructure", desc: "Deploy to 180+ regions with a single command. True scale, zero effort." },
    { icon: BarChart3, title: "Deep Observability", desc: "Real-time analytics that go beyond metrics. Understand the 'why' behind the 'what'." }
  ];

  return (
    <section id="features" className="py-24 bg-gray-950 relative">
      {/* Decorative side glows */}
      <div className="absolute top-1/2 -left-64 w-96 h-96 bg-[#ff3c00]/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/4 -right-64 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-block relative">
            <h2 className="text-[#ff3c00] font-space font-bold tracking-[0.3em] text-xs uppercase mb-4 animate-pulse">Core Ecosystem</h2>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-[#ff3c00]"></div>
          </div>
          <h3 className="text-white text-4xl md:text-6xl font-space font-bold mb-6 tracking-tighter">
            Built for the <span className="shimmer-text">modern edge.</span>
          </h3>
          <p className="text-gray-500 max-w-xl mx-auto text-lg font-space italic">
            Everything you need to deploy globally distributed interfaces with zero latency.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <FeatureCard 
              key={f.title}
              index={i}
              icon={f.icon} 
              title={f.title} 
              desc={f.desc} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};
