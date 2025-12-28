import React, { useState } from 'react';
import { Github, Instagram, Linkedin, Menu, X } from 'lucide-react';

type AvatarProps = {
  imageSrc: string;
  delay: number;
};

const Avatar: React.FC<AvatarProps> = ({ imageSrc, delay }) => {
  return (
    <div 
      className="relative h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10 rounded-full overflow-hidden border-2 border-gray-700 shadow-lg animate-fadeIn hover:border-[#ff3c00] transition-colors cursor-pointer"
      style={{ animationDelay: `${delay}ms` }}
    >
      <img 
        src={imageSrc} 
        alt="User avatar" 
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
    </div>
  );
};

const TrustElements: React.FC = () => {
  const avatars = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop",
  ];

  return (
    <div className="inline-flex items-center space-x-3 bg-gray-900/60 backdrop-blur-sm rounded-full py-2 px-3 sm:py-2 sm:px-4 text-xs sm:text-sm border border-white/5">
      <div className="flex -space-x-2 sm:-space-x-3">
        {avatars.map((avatar, index) => (
          <Avatar key={index} imageSrc={avatar} delay={index * 200} />
        ))}
      </div>
      <p className="text-white animate-fadeIn whitespace-nowrap font-space" style={{ animationDelay: '800ms' }}>
        <span className="text-white font-semibold">2.4K</span> currently on the waitlist
      </p>
    </div>
  );
};

const WaitlistForm: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setEmail('');
      
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    }, 1500);
  };

  return (
    <div className="relative z-10 w-full">
      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Your Email"
            className="flex-1 px-6 sm:px-8 py-3 sm:py-4 rounded-full bg-gray-900/60 border border-gray-700 focus:border-[#ff3c00] focus:ring-2 focus:ring-[#ff3c00]/20 focus:shadow-[0_0_20px_rgba(255,60,0,0.2)] outline-none text-white text-sm sm:text-base shadow-[0_0_15px_rgba(0,0,0,0.3)] backdrop-blur-sm transition-all duration-300 font-space"
            required
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className={`px-6 sm:px-8 py-3 sm:py-4 rounded-full transition-all duration-300 transform hover:scale-105 whitespace-nowrap text-sm sm:text-base font-space font-bold ${
              isSubmitting 
                ? 'bg-gray-600 text-gray-300 cursor-not-allowed' 
                : 'bg-white hover:bg-[#ff3c00] hover:text-white text-black'
            }`}
          >
            {isSubmitting ? (
              <div className="h-4 w-4 sm:h-5 sm:w-5 border-2 border-gray-300 border-t-black rounded-full animate-spin"></div>
            ) : (
              'Join The Waitlist'
            )}
          </button>
        </form>
      ) : (
        <div className="bg-green-500/10 border border-green-500/30 text-green-400 rounded-full px-6 sm:px-8 py-3 sm:py-4 text-center animate-fadeIn text-sm sm:text-base font-space font-medium shadow-[0_0_20px_rgba(34,197,94,0.1)]">
          Connection established. We'll be in touch soon.
        </div>
      )}
    </div>
  );
};

const GradientBars: React.FC = () => {
  const [numBars] = useState(15);

  const calculateHeight = (index: number, total: number) => {
    const position = index / (total - 1);
    const center = 0.5;
    const distanceFromCenter = Math.abs(position - center);
    
    // Base height following a power curve for the signature V-shape
    const baseHeight = 30 + 70 * Math.pow(distanceFromCenter * 2, 1.4);
    
    // Add an organic secondary wave for flow
    const wave = Math.sin(position * Math.PI * 3) * 8;
    
    return Math.min(100, Math.max(15, baseHeight + wave));
  };

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <div 
        className="flex h-full items-end"
        style={{
          width: '100%',
          transform: 'translateZ(0)',
          backfaceVisibility: 'hidden',
        }}
      >
        {Array.from({ length: numBars }).map((_, index) => {
          const height = calculateHeight(index, numBars);
          return (
            <div
              key={index}
              className="animate-pulseBar"
              style={{
                flex: '1 0 calc(100% / 15)',
                maxWidth: 'calc(100% / 15)',
                height: `${height}%`,
                // Vibrant multi-tonal gradient shifting from Safety Orange to Deep Magenta
                background: 'linear-gradient(to top, #ff3c00, #ff0080, transparent)',
                transformOrigin: 'bottom',
                transition: 'height 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
                animationDelay: `${index * 0.15}s`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent py-6 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-[#ff3c00] rounded-sm rotate-45 flex items-center justify-center">
              <div className="w-2.5 h-2.5 bg-white rounded-full -rotate-45"></div>
            </div>
            <span className="text-white font-bold text-xl tracking-tighter font-space">
              NEURALIX
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-400 hover:text-white transition-colors duration-300 font-space text-sm">
              Features
            </a>
            <a href="#vision" className="text-gray-400 hover:text-white transition-colors duration-300 font-space text-sm">
              Vision
            </a>
            <a href="#press" className="text-gray-400 hover:text-white transition-colors duration-300 font-space text-sm">
              Press
            </a>
            <a href="#contact" className="text-gray-400 hover:text-white transition-colors duration-300 font-space text-sm">
              Contact
            </a>
            <button className="bg-white hover:bg-[#ff3c00] hover:text-white text-black px-6 py-2 rounded-full transition-all duration-300 transform hover:scale-105 font-space text-sm font-bold shadow-lg">
              Join The Waitlist
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white p-2">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-gray-950 bg-opacity-95 backdrop-blur-md rounded-2xl p-6 animate-fadeIn border border-gray-800">
            <div className="flex flex-col space-y-6">
              <a href="#features" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors duration-300 py-1 font-space">
                Features
              </a>
              <a href="#vision" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors duration-300 py-1 font-space">
                Vision
              </a>
              <a href="#press" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors duration-300 py-1 font-space">
                Press
              </a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors duration-300 py-1 font-space">
                Contact
              </a>
              <button className="bg-[#ff3c00] text-white px-5 py-4 rounded-full transition-all duration-300 w-full font-space font-bold">
                Join The Waitlist
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export const Component: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center px-6 sm:px-8 md:px-12 overflow-hidden bg-gray-950">
      <GradientBars />
      <Navbar />
      
      <div className="relative z-10 text-center w-full max-w-5xl mx-auto flex flex-col items-center justify-center min-h-screen py-24">
        <div className="mb-8 md:mb-12">
          <TrustElements />
        </div>
        
        <h1 className="w-full text-white leading-[1.1] tracking-tight mb-8 animate-fadeIn px-4 flex flex-col items-center">
          <span className="block font-inter font-medium text-[clamp(2rem,8vw,4.5rem)]">
            Redefining What's Possible,
          </span>
          <span className="block font-serif italic text-[clamp(2.5rem,10vw,5.5rem)] text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
            One Experience at a Time.
          </span>
        </h1>
        
        <div className="mb-10 md:mb-16 px-4">
          <p className="text-[clamp(1.1rem,3vw,1.4rem)] text-gray-400 leading-relaxed animate-fadeIn animation-delay-200 font-space max-w-2xl mx-auto">
            Be the first to know when we launch our revolutionary platform.
            Join the waitlist today for exclusive early access and perks.
          </p>
        </div>
        
        <div className="w-full max-w-2xl mb-12 px-4">
          <WaitlistForm />
        </div>
        
        <div className="flex justify-center space-x-8 animate-fadeIn" style={{ animationDelay: '1000ms' }}>
          <a href="#" className="text-gray-500 hover:text-[#ff3c00] transition-all duration-300 transform hover:scale-125">
            <Instagram size={22} />
          </a>
          <a href="#" className="text-gray-500 hover:text-[#ff3c00] transition-all duration-300 transform hover:scale-125">
            <Linkedin size={22} />
          </a>
          <a href="#" className="text-gray-500 hover:text-[#ff3c00] transition-all duration-300 transform hover:scale-125">
            <Github size={22} />
          </a>
        </div>
      </div>
    </section>
  );
};