import React from 'react';
import escritorioImg from '../assets/escritorio-adv.jpg';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  currentPage: string;
  backgroundImage?: string;
}

const PageBanner: React.FC<PageBannerProps> = ({
  eyebrow,
  title,
  subtitle,
  currentPage,
  backgroundImage = escritorioImg,
}) => {
  return (
    <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 flex items-center justify-center bg-brand-dark">
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImage}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-dark/80 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <span className="block text-brand-gold font-bold tracking-[0.2em] mb-3 uppercase text-xs md:text-sm">
          {eyebrow}
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold leading-tight mb-4">
          {title}
        </h1>
        <p className="text-base md:text-lg text-gray-200 max-w-2xl mx-auto font-light mb-6">
          {subtitle}
        </p>
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gray-300">
          <a href="index.html" className="hover:text-brand-gold transition-colors">
            Home
          </a>
          <span className="text-brand-gold">/</span>
          <span className="text-brand-gold font-bold">{currentPage}</span>
        </div>
      </div>
    </section>
  );
};

export default PageBanner;
