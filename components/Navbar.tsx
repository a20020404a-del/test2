
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for navbar background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const navLinks = [
    { name: 'Philosophy', href: '#about', sub: '01' },
    { name: 'Collection', href: '#gallery', sub: '02' },
    { name: 'Service', href: '#services', sub: '03' },
    { name: 'Staff', href: '#staff', sub: '04' },
    { name: 'Access', href: '#access', sub: '05' },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-700 ${scrolled || isOpen ? 'glass border-b border-stone-200/50 py-3' : 'bg-transparent py-8'}`}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          <div className="flex items-center z-[110]">
            <a href="#" className="group" onClick={closeMenu}>
              <span className="text-2xl md:text-3xl font-serif font-light tracking-[0.15em] text-stone-900 group-hover:text-amber-700 transition-colors">
                LUMIÈRE
              </span>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.3em] font-medium text-stone-500 hover:text-stone-900 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="bg-stone-900 text-stone-50 text-[10px] uppercase tracking-[0.3em] px-8 py-3.5 rounded-sm hover:bg-stone-800 transition-all shadow-xl shadow-stone-200">
              Reservation
            </button>
          </div>

          {/* Mobile toggle */}
          <div className="lg:hidden flex items-center z-[110]">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-stone-900 p-2 focus:outline-none transition-transform duration-300 active:scale-90"
              aria-label="Toggle menu"
            >
              {isOpen ? <X strokeWidth={1} size={32} /> : <Menu strokeWidth={1} size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu overlay - Redesigned for clarity */}
      <div 
        className={`fixed inset-0 bg-stone-50/95 backdrop-blur-md z-[100] flex flex-col items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] lg:hidden ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'
        }`}
      >
        <div className="flex flex-col items-center w-full px-6 text-center">
          <span className="text-[10px] uppercase tracking-[0.6em] text-stone-400 mb-12 transform transition-all duration-700 delay-100 opacity-0 data-[open=true]:opacity-100" data-open={isOpen}>
            Menu
          </span>
          
          <div className="flex flex-col items-center space-y-6 md:space-y-8 w-full max-w-xs">
            {navLinks.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className={`group relative flex items-center justify-center w-full py-2 transition-all duration-700 transform ${
                  isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
                style={{ transitionDelay: `${idx * 70 + 150}ms` }}
              >
                <span className="absolute left-0 text-[9px] font-serif italic text-amber-600/60 transition-all group-hover:left-4">
                  {link.sub}
                </span>
                <span className="text-3xl md:text-4xl font-serif text-stone-800 tracking-widest group-hover:text-amber-700 transition-colors">
                  {link.name}
                </span>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-amber-200 transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className={`mt-16 flex flex-col items-center space-y-8 transition-all duration-700 delay-500 transform ${
            isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <button 
              onClick={closeMenu} 
              className="bg-stone-900 text-stone-50 px-16 py-5 text-[11px] uppercase tracking-[0.5em] shadow-2xl hover:bg-amber-800 transition-all active:scale-95"
            >
              Reserve Now
            </button>
            
            <div className="flex space-x-8 text-stone-400">
              <span className="text-[10px] uppercase tracking-[0.3em]">Instagram</span>
              <span className="text-[10px] uppercase tracking-[0.3em]">Access</span>
            </div>
          </div>
        </div>
        
        {/* Floating background text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-stone-200/20 text-[25vw] font-serif select-none pointer-events-none -z-10">
          Art
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
