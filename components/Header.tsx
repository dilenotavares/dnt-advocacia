import React, { useState, useEffect } from 'react';
import { SITE_CONFIG, PageKey } from '../constants/siteConfig';

interface HeaderProps {
  activePage?: PageKey;
}

const Header: React.FC<HeaderProps> = ({ activePage = 'home' }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a
              href="index.html"
              className={`text-2xl font-bold font-playfair tracking-wide transition-colors duration-300 ${
                isScrolled ? 'text-brand-dark' : 'text-white'
              }`}
            >
              {SITE_CONFIG.brandFirst}{' '}
              <span className="text-brand-gold">{SITE_CONFIG.brandSecond}</span>
            </a>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8 items-center">
            {SITE_CONFIG.navLinks.map((link) => {
              const isActive = activePage === link.key;
              return (
                <a
                  key={link.key}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-sm font-medium uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'text-brand-gold font-bold border-b-2 border-brand-gold pb-1'
                      : isScrolled
                        ? 'text-gray-700 hover:text-brand-gold'
                        : 'text-white hover:text-brand-gold'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <a
              href={SITE_CONFIG.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gold text-white px-5 py-2 rounded-full font-bold text-sm shadow-lg hover:bg-yellow-600 transition-all transform hover:scale-105 flex items-center gap-2"
            >
              <i className="fa-brands fa-whatsapp text-lg"></i>
              WhatsApp
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              type="button"
              aria-label="Abrir menu de navegação"
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`text-2xl focus:outline-none transition-colors duration-300 ${
                isScrolled ? 'text-brand-dark' : 'text-white'
              }`}
            >
              <i className={`fa-solid ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-xl absolute w-full top-full left-0 border-t border-gray-100">
          <div className="px-4 pt-2 pb-4 space-y-1 flex flex-col items-center">
            {SITE_CONFIG.navLinks.map((link) => {
              const isActive = activePage === link.key;
              return (
                <a
                  key={link.key}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`block px-3 py-2 text-base font-medium ${
                    isActive
                      ? 'text-brand-gold font-bold'
                      : 'text-gray-700 hover:text-brand-gold'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              );
            })}
            <a
              href={SITE_CONFIG.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-gold hover:bg-yellow-600 w-full"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <i className="fa-brands fa-whatsapp mr-2"></i>
              Falar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
