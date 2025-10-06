import React from 'react';

const Header = () => {
  return (
    <header className="relative overflow-hidden" style={{ backgroundColor: '#161E19' }}>
      {/* GIF de fundo do portal - repetindo do centro */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{ 
          backgroundImage: 'url(/portal-header.gif)',
          backgroundSize: '980px',
          backgroundRepeat: 'repeat',
          backgroundPosition: 'center'
        }}
      ></div>
      
      {/* Conteúdo */}
      <div className="container mx-auto px-4 pt-20 pb-24 relative z-10">
        <h1 className="text-5xl md:text-6xl font-bold text-center drop-shadow-2xl font-rick tracking-wider text-white">
          RICK AND MORTY
        </h1>
      </div>
    </header>
  );
};

export default Header;