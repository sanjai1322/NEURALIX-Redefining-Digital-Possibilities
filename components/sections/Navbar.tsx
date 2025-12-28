
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);

      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Vision', href: '#vision' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Waitlist', href: '#hero' },
  ];

  const BrandLogo = ({ className = "" }) => (
    <a href="#hero" onClick={() => setIsMenuOpen(false)} className={`flex items-center space-x-3 group relative ${className}`}>
      <div className="w-8 h-8 md:w-9 md:h-9 bg-[#ff3c00] rounded-sm transform rotate-45 flex items-center justify-center transition-all duration-700 group-hover:rotate-[225deg] shadow-[0_0_15px_rgba(255,60,0,0.3)]">
        <div className="w-3 h-3 md:w-4 md:h-4 bg-white rounded-full transform -rotate-45 group-hover:scale-50 transition-transform duration-500"></div>
      </div>
      <div className="flex flex-col">
        <span className="text-white font-black text-lg md:text-xl tracking-[0.15em] font-space leading-none uppercase">
          NEURALIX
        </span>
      </div>
    </a>
  );

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-4 sm:px-6 md:px-12 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${
        isScrolled 
          ? 'py-3 bg-gray-950/90 backdrop-blur-2xl border-b border-white/5 shadow-2xl' 
          : 'py-6 md:py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <BrandLogo />

        <div className="hidden md:flex items-center space-x-10 lg:space-x-12">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              className="relative text-gray-400 hover:text-white transition-colors duration-300 font-space text-xs lg:text-sm font-medium tracking-widest uppercase group/link"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#ff3c00] transition-all duration-300 group-hover/link:w-full"></span>
            </a>
          ))}
          
          <a 
            href="#hero"
            className="group relative inline-flex items-center justify-center px-6 lg:px-8 py-2.5 lg:py-3 font-space font-bold text-xs lg:text-sm tracking-widest text-black transition-all duration-500 bg-white rounded-full hover:bg-[#ff3c00] hover:text-white transform hover:scale-105 active:scale-95 shadow-lg overflow-hidden"
          >
            <span className="relative z-10">GET ACCESS</span>
            <div className="absolute inset-0 bg-[#ff3c00] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>
          </a>
        </div>

        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="text-white p-2 transition-transform active:scale-90"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Menu Overlay */}
      <div 
        className={`fixed inset-0 h-screen w-full bg-gray-950/98 backdrop-blur-3xl transition-all duration-500 md:hidden flex flex-col px-6 py-8 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto translate-x-0' : 'opacity-0 pointer-events-none translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center mb-12">
          <BrandLogo />
          <button onClick={() => setIsMenuOpen(false)} className="text-white p-2">
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col space-y-6">
          {navLinks.map((link, idx) => (
            <a 
              key={link.name}
              href={link.href} 
              onClick={() => setIsMenuOpen(false)}
              className="text-3xl font-space font-bold text-white hover:text-[#ff3c00] transition-all tracking-tight border-b border-white/5 pb-4"
              style={{ transitionDelay: `${idx * 75}ms` }}
            >
              {link.name}
            </a>
          ))}
        </div>
        
        <div className="mt-auto">
          <a 
            href="#hero"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center justify-center bg-[#ff3c00] text-white px-8 py-5 rounded-2xl font-space font-black tracking-widest text-center w-full shadow-2xl transform active:scale-95"
          >
            GET ACCESS NOW
          </a>
        </div>
      </div>
    </nav>
  );
};
