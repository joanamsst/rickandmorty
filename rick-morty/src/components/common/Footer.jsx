import React from 'react';
import { ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-custom-green to-portal-dark text-white mt-8 border-t-2 border-white">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="text-center md:text-left">
            <p className="font-bold font-rick">Rick and Morty Explorer</p>
            <p className="text-xs text-white/70">Data provided by The Rick and Morty API</p>
          </div>
          
          <div>
            <a 
              href="https://rickandmortyapi.com/documentation" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/90 hover:text-white transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span className="text-sm font-semibold">API Documentation</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;