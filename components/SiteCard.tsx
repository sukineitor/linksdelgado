import React from 'react';
import type { Site } from '../types';

interface SiteCardProps {
  site: Site;
}

const SiteCard: React.FC<SiteCardProps> = ({ site }) => {
  return (
    <a
      href={site.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-xl rounded-3xl overflow-hidden transition-all duration-500 ease-out hover:scale-[1.02] active:scale-[0.98] shadow-[0_8px_30px_rgb(0,0,0,0.4)] hover:shadow-[0_20px_60px_rgba(252,186,0,0.25)] border border-gray-700/50 hover:border-[#FCBA00]/50"
    >
      <div className="relative overflow-hidden">
        <img
          className="w-full h-60 md:h-64 object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
          src={site.imageUrl}
          alt={`Imagen para ${site.name}`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-black/60"></div>
        <div className="absolute top-3 right-3 bg-[#FCBA00]/20 backdrop-blur-md rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <svg className="w-5 h-5 text-[#FCBA00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2 group-hover:text-[#FCBA00] transition-colors duration-300">{site.name}</h3>
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">{site.description}</p>
      </div>
    </a>
  );
};

export default SiteCard;
