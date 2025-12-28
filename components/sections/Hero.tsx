
import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Globe, Cpu, Zap } from 'lucide-react';

const Avatar: React.FC<{ src: string; delay: number }> = ({ src, delay }) => (
  <div 
    className="relative h-7 w-7 sm:h-9 sm:w-9 rounded-full overflow-hidden border-2 border-gray-800 shadow-2xl animate-fadeIn transition-all duration-500 cursor-pointer group/avatar"
    style={{ animationDelay: `${delay}ms` }}
  >
    <img src={src} alt="User" className="h-full w-full object-cover transition-transform duration-700 group-hover/avatar:scale-110" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#ff3c00]/30 to-transparent opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-300"></div>
  </div>
);

const GradientBars: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  // Reduce density on smaller screens
  const [bars, setBars] = useState(12);
  
  useEffect(() => {
    const updateBars = () => {
      setBars(window.innerWidth < 768 ? 10 : 20);
    };
    updateBars();
    window.addEventListener('resize', updateBars);
    return () => window.removeEventListener('resize', updateBars);
  }, []);

  const calculateHeight = (index: number) => {
    const pos = index / (bars - 1);
    const dist = Math.abs(pos - 0.5) * 2;
    return 15 + (80 * Math.pow(dist, 1.8));
  };

  return (
    <div 
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none"
      style={{ transform: `translate3d(0, ${scrollY * 0.15}px, 0)` }}
    >
      <div className="flex h-full items-end opacity-40 md:opacity-60 px-0">
        {Array.from({ length: bars }).map((_, i) => (
          <div
            key={i}
            className="flex-1 animate-pulseBar"
            style={{
              height: `${calculateHeight(i)}%`,
              background: 'linear-gradient(to top, #ff3c00, #ff0080, transparent)',
              animationDelay: `${Math.sin(i * 0.5) * 1.2}s`,
              animationDuration: `${4 + Math.cos(i * 0.8) * 2}s`,
              margin: '0 1px',
              borderRadius: '2px 2px 0 0'
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent h-1/3 bottom-0"></div>
    </div>
  );
};

export const Hero: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="hero" className="relative min-h-[90vh] md:min-h-screen flex flex-col items-center justify-center pt-24 pb-12 md:pt-32 md:pb-24 overflow-hidden bg-gray-950">
      <GradientBars scrollY={scrollY} />
      
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="inline-flex items-center gap-3 md:gap-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full py-2 px-3 sm:px-5 mb-8 md:mb-12 animate-fadeIn shadow-lg group/badge">
          <div className="flex -space-x-2 sm:-space-x-3">
            {[20, 21, 22, 23].map((i) => (
              <Avatar key={i} delay={i * 100} src={`https://i.pravatar.cc/100?img=${i}`} />
            ))}
          </div>
          <div className="w-px h-3 sm:h-4 bg-white/20"></div>
          <p className="text-gray-400 font-space text-[10px] sm:text-xs md:text-sm tracking-wide">
            Trusted by <span className="text-white font-bold">4.8k+</span> pioneers
          </p>
        </div>

        <h1 className="mb-6 md:mb-10 animate-fadeIn px-2">
          <span className="block font-space font-bold text-[clamp(2.2rem,10vw,5.5rem)] leading-[1.1] tracking-tight text-white uppercase">
            ARCHITECT THE
          </span>
          <span className="block font-serif italic text-[clamp(2.4rem,12vw,6rem)] leading-[1] text-transparent bg-clip-text bg-gradient-to-r from-[#ff3c00] via-white to-[#ff3c00] bg-[length:200%_auto] animate-gradientFlow">
            Spatial Frontier.
          </span>
        </h1>

        <div className="max-w-2xl mx-auto mb-10 md:mb-14 space-y-4 md:space-y-6 animate-fadeIn animation-delay-200 px-4">
          <p className="text-gray-400 text-base md:text-xl font-space leading-relaxed">
            NEURALIX is the first <span className="text-white font-medium">neural-edge substrate</span> designed for the next era of computing.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 text-gray-500 text-[10px] md:text-xs font-space uppercase tracking-[0.2em]">
            <span className="flex items-center gap-2 group/icon transition-colors hover:text-white">
              <Zap size={12} className="text-[#ff3c00]" /> 0.4ms Latency
            </span>
            <span className="flex items-center gap-2 group/icon transition-colors hover:text-white">
              <Globe size={12} className="text-[#ff3c00]" /> Global Edge
            </span>
            <span className="flex items-center gap-2 group/icon transition-colors hover:text-white">
              <Cpu size={12} className="text-[#ff3c00]" /> Neural Sync
            </span>
          </div>
        </div>

        <div className="max-w-xl mx-auto mb-12 md:mb-20 animate-fadeIn animation-delay-400 px-2 sm:px-0">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="relative flex flex-col sm:flex-row p-1 sm:p-1.5 bg-gray-900/60 backdrop-blur-2xl border border-white/5 rounded-2xl sm:rounded-full focus-within:ring-1 ring-[#ff3c00]/50 transition-all duration-500 shadow-2xl">
              <input 
                type="email" 
                placeholder="Secure your node address..." 
                className="flex-1 bg-transparent border-none outline-none px-6 py-4 text-white font-space placeholder:text-gray-600 focus:ring-0 text-sm md:text-base"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="relative bg-white text-black px-8 py-4 rounded-xl sm:rounded-full flex items-center justify-center space-x-2 transition-all duration-500 font-bold overflow-hidden group/btn hover:text-white active:scale-95">
                <div className="absolute inset-0 bg-[#ff3c00] translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-out"></div>
                <span className="relative z-10">Access</span>
                <ArrowRight size={18} className="relative z-10 transition-transform duration-500 group-hover/btn:translate-x-1" />
              </button>
            </form>
          ) : (
            <div className="bg-green-500/10 border border-green-500/30 text-green-400 py-4 px-8 rounded-full font-space animate-fadeIn">
              Connection established. Welcome.
            </div>
          )}
        </div>

        <div className="hidden sm:flex absolute -bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-4 opacity-20">
          <div className="w-px h-16 bg-gradient-to-b from-white to-transparent"></div>
          <p className="text-[10px] text-white font-space uppercase tracking-[0.5em] rotate-180 [writing-mode:vertical-lr]">Scroll</p>
        </div>
      </div>
      
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-[#ff3c00]/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-[#ff0080]/10 rounded-full blur-[80px] md:blur-[100px] pointer-events-none animate-pulse delay-700"></div>
    </section>
  );
};
