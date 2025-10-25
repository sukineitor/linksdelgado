import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-[#303030]/95 backdrop-blur-2xl border-b border-[#FCBA00]/30 sticky top-0 z-50 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-[#FCBA00] to-[#e6a800] rounded-2xl p-2.5 shadow-lg shadow-[#FCBA00]/30">
              <svg className="w-6 h-6 text-[#303030]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">
              Delgado<span className="text-[#FCBA00]"> Links</span>
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
