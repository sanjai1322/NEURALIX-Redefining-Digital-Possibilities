
import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { Features } from './components/sections/Features';
import { Vision } from './components/sections/Vision';
import { Pricing } from './components/sections/Pricing';
import { Stats } from './components/sections/Stats';
import { Footer } from './components/sections/Footer';

type AnimationType = 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'zoom-in' | 'blur-in';

const ScrollReveal: React.FC<{ children: React.ReactNode; type?: AnimationType; delay?: number }> = ({ 
  children, 
  type = 'fade-up', 
  delay = 0 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);
    return () => currentRef && observer.unobserve(currentRef);
  }, []);

  const getAnimationClass = () => {
    if (!isVisible) {
      switch (type) {
        case 'fade-up': return 'opacity-0 translate-y-12';
        case 'slide-left': return 'opacity-0 -translate-x-12';
        case 'slide-right': return 'opacity-0 translate-x-12';
        case 'zoom-in': return 'opacity-0 scale-90';
        case 'blur-in': return 'opacity-0 blur-lg';
        default: return 'opacity-0';
      }
    }
    return 'opacity-100 translate-y-0 translate-x-0 scale-100 blur-0';
  };

  return (
    <div
      ref={domRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[1000ms] cubic-bezier(0.2, 0.8, 0.2, 1) ${getAnimationClass()}`}
    >
      {children}
    </div>
  );
};

function App() {
  return (
    <div className="relative bg-gray-950 font-inter overflow-x-hidden selection:bg-[#ff3c00]/30 selection:text-white">
      <Navbar />
      <Hero />
      
      <ScrollReveal type="zoom-in">
        <Stats />
      </ScrollReveal>
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-800 to-transparent animate-draw"></div>
      </div>

      <ScrollReveal type="fade-up">
        <Features />
      </ScrollReveal>
      
      <ScrollReveal type="blur-in">
        <Vision />
      </ScrollReveal>
      
      <ScrollReveal type="fade-up">
        <Pricing />
      </ScrollReveal>
      
      <Footer />
    </div>
  );
}

export default App;
