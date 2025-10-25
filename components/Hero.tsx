import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#303030] via-[#2a2a2a] to-[#252525]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content Side */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <div className="inline-block bg-[#FCBA00]/10 backdrop-blur-sm border border-[#FCBA00]/30 rounded-full px-4 py-2 mb-6">
              <span className="text-[#FCBA00] text-sm font-semibold">Acceso Rápido a Servicios</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              Tu puerta de entrada a <span className="text-[#FCBA00]">servicios digitales</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Accede de manera rápida y sencilla a los principales servicios en línea del Perú. 
              Todo lo que necesitas en un solo lugar.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <div className="flex items-center space-x-2 bg-gray-800/50 backdrop-blur-sm rounded-xl px-4 py-3 border border-gray-700/50">
                <svg className="w-5 h-5 text-[#FCBA00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="text-sm text-gray-300">Seguro y Confiable</span>
              </div>
              <div className="flex items-center space-x-2 bg-gray-800/50 backdrop-blur-sm rounded-xl px-4 py-3 border border-gray-700/50">
                <svg className="w-5 h-5 text-[#FCBA00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="text-sm text-gray-300">Acceso Instantáneo</span>
              </div>
            </div>
          </div>

          {/* Image Side */}
          <div className="order-1 lg:order-2">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#FCBA00] to-[#e6a800] rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>
              <div className="relative bg-gray-800/30 backdrop-blur-sm rounded-3xl overflow-hidden border border-gray-700/50 shadow-2xl">
                <img
                  src="/fondo.png"
                  alt="Delgado - Asesoría Inmobiliaria"
                  className="w-full h-72 md:h-80 lg:h-96 object-cover object-left md:object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#303030] via-transparent to-transparent opacity-40"></div>
                {/* Cover tiny watermark corner if present */}
                <div className="pointer-events-none absolute bottom-0 right-0 w-24 h-20 md:w-28 md:h-24 bg-gradient-to-tl from-[#303030] via-black/20 to-transparent"></div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#FCBA00]/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#FCBA00]/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-12 fill-current text-[#303030]" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
