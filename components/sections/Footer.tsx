
import React from 'react';
import { Twitter, Instagram, Linkedin, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-950 border-t border-gray-900 pt-16 md:pt-24 pb-8 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 mb-16 md:mb-24">
          <div className="col-span-2 lg:col-span-2">
            <a href="#hero" className="flex items-center space-x-2 mb-6 md:mb-8">
              <div className="w-8 h-8 bg-[#ff3c00] rounded-sm transform rotate-45 flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-full transform -rotate-45"></div>
              </div>
              <span className="text-white font-bold text-xl tracking-tighter font-space uppercase">NEURALIX</span>
            </a>
            <p className="text-gray-500 max-w-sm font-inter text-sm md:text-base leading-relaxed mb-8">
              Empowering pioneers to architect the next era of digital substrate. Global, lightning-fast, and neural-aware.
            </p>
            <div className="flex space-x-6">
              {[Twitter, Instagram, Linkedin, Github].map((Icon, i) => (
                <a key={i} href="#" className="text-gray-500 hover:text-[#ff3c00] transition-colors p-1" aria-label="Social Link">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
          
          <div className="col-span-1">
            <h4 className="text-white font-space font-bold mb-4 md:mb-6 text-xs md:text-sm tracking-widest uppercase">Product</h4>
            <ul className="space-y-3 md:space-y-4">
              {['Features', 'API Docs', 'Pricing', 'Changelog'].map((item) => (
                <li key={item}><a href="#" className="text-gray-500 hover:text-white transition-colors text-xs md:text-sm">{item}</a></li>
              ))}
            </ul>
          </div>
          
          <div className="col-span-1">
            <h4 className="text-white font-space font-bold mb-4 md:mb-6 text-xs md:text-sm tracking-widest uppercase">Company</h4>
            <ul className="space-y-3 md:space-y-4">
              {['About', 'Vision', 'Careers', 'Press'].map((item) => (
                <li key={item}><a href="#" className="text-gray-500 hover:text-white transition-colors text-xs md:text-sm">{item}</a></li>
              ))}
            </ul>
          </div>
          
          <div className="col-span-2 md:col-span-1 mt-4 md:mt-0">
            <h4 className="text-white font-space font-bold mb-4 md:mb-6 text-xs md:text-sm tracking-widest uppercase">Legal</h4>
            <ul className="space-y-3 md:space-y-4">
              {['Privacy', 'Terms', 'Security', 'Cookies'].map((item) => (
                <li key={item}><a href="#" className="text-gray-500 hover:text-white transition-colors text-xs md:text-sm">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-900 flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0 text-[10px] md:text-xs font-space tracking-[0.2em] uppercase text-center lg:text-left">
          <p className="text-gray-600">© {currentYear} NEURALIX SYSTEMS INC. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-8 text-gray-600">
            <a href="#" className="hover:text-white transition-colors">All Systems Operational</a>
            <a href="#" className="hover:text-white transition-colors">Powered by Code Constellation</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
