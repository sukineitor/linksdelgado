
import React, { useState } from 'react';
import { SITES_DATA } from './data/sites';
import type { Site } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import SiteCard from './components/SiteCard';

const App: React.FC = () => {
  const [sites] = useState<Site[]>(SITES_DATA);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#303030] via-[#2a2a2a] to-[#1f1f1f] text-white font-sans relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -right-40 w-96 h-96 bg-[#FCBA00]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 -left-40 w-96 h-96 bg-[#FCBA00]/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative z-10">
        <Header />
        <Hero />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {sites.length > 0 ? (
            <>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-2">Servicios en Línea</h2>
                <p className="text-gray-400">Accede rápidamente a los servicios más importantes del Perú</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sites.map((site) => (
                  <SiteCard key={site.id} site={site} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <div className="bg-gray-800/30 backdrop-blur-xl rounded-3xl p-12 border border-gray-700/50 max-w-md mx-auto">
                <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                <h2 className="text-2xl text-gray-300 font-semibold mb-2">No hay servicios guardados</h2>
                <p className="text-gray-500">Agrega tus servicios favoritos para verlos aquí</p>
              </div>
            </div>
          )}
        </main>
        <footer className="relative text-center py-8 text-gray-500 text-sm border-t border-gray-800/50 backdrop-blur-xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-[#FCBA00]/5 to-transparent"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col items-center space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-1 h-1 rounded-full bg-[#FCBA00] animate-pulse"></div>
                <p className="text-gray-400 italic">"Conectando servicios, simplificando vidas"</p>
                <div className="w-1 h-1 rounded-full bg-[#FCBA00] animate-pulse"></div>
              </div>
              <div className="flex items-center space-x-3 text-xs">
                <span className="text-gray-600">Creado por</span>
                <span className="text-[#FCBA00] font-semibold tracking-wide">LeoJhonV</span>
                <span className="text-gray-700">•</span>
                <span className="text-gray-600">React • Tailwind CSS</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
