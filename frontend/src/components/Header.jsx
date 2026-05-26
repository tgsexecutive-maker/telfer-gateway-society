import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('hero')}>
            <img
              src="https://customer-assets.emergentagent.com/job_telfer-bridge/artifacts/mrhj3qcm_tgs-dark.png"
              alt="TGS Logo"
              className="h-10 sm:h-12 w-auto object-contain mix-blend-multiply"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('mission')}
              className="text-slate-700 hover:text-[#8B1538] transition-colors duration-200 font-medium"
            >
              Mission
            </button>
            <button
              onClick={() => scrollToSection('industries')}
              className="text-slate-700 hover:text-[#8B1538] transition-colors duration-200 font-medium"
            >
              Industries
            </button>
            <button
              onClick={() => scrollToSection('events')}
              className="text-slate-700 hover:text-[#8B1538] transition-colors duration-200 font-medium"
            >
              Events
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-slate-700 hover:text-[#8B1538] transition-colors duration-200 font-medium"
            >
              Contact
            </button>
            <Button
              onClick={() => scrollToSection('events')}
              className="bg-[#8B1538] hover:bg-[#6B1028] text-white transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Get Involved
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-700 hover:text-[#8B1538] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-200 bg-white/95 backdrop-blur-md">
            <nav className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('mission')}
                className="text-slate-700 hover:text-[#8B1538] transition-colors duration-200 font-medium text-left px-2"
              >
                Mission
              </button>
              <button
                onClick={() => scrollToSection('industries')}
                className="text-slate-700 hover:text-[#8B1538] transition-colors duration-200 font-medium text-left px-2"
              >
                Industries
              </button>
              <button
                onClick={() => scrollToSection('events')}
                className="text-slate-700 hover:text-[#8B1538] transition-colors duration-200 font-medium text-left px-2"
              >
                Events
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-slate-700 hover:text-[#8B1538] transition-colors duration-200 font-medium text-left px-2"
              >
                Contact
              </button>
              <Button
                onClick={() => scrollToSection('events')}
                className="bg-[#8B1538] hover:bg-[#6B1028] text-white transition-all duration-200 w-full"
              >
                Get Involved
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
