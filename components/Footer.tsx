import React from 'react';
import { SITE_CONFIG, PageKey } from '../constants/siteConfig';

interface FooterProps {
  activePage?: PageKey;
}

const Footer: React.FC<FooterProps> = ({ activePage }) => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div>
            <a
              href="index.html"
              className="text-3xl font-bold font-playfair tracking-wide text-white"
            >
              {SITE_CONFIG.brandFirst}{' '}
              <span className="text-brand-gold">{SITE_CONFIG.brandSecond}</span>
            </a>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 md:gap-8">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className={`text-sm transition-colors ${
                  activePage === link.key
                    ? 'text-brand-gold font-bold'
                    : 'text-gray-400 hover:text-brand-gold'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>{SITE_CONFIG.copyright}</p>
          <div className="mt-4 md:mt-0 flex space-x-4">
            <a
              href={SITE_CONFIG.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-white transition-colors"
            >
              <i className="fa-brands fa-linkedin text-xl"></i>
            </a>
            <a
              href={SITE_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-white transition-colors"
            >
              <i className="fa-brands fa-instagram text-xl"></i>
            </a>
            <a
              href={SITE_CONFIG.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-white transition-colors"
            >
              <i className="fa-brands fa-facebook text-xl"></i>
            </a>
            <a
              href={SITE_CONFIG.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="hover:text-brand-gold transition-colors"
            >
              <i className="fa-brands fa-whatsapp text-xl"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
