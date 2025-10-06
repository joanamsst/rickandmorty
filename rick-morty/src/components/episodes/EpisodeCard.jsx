import React from 'react';
import { Tv } from 'lucide-react';

const EpisodeCard = ({ episode }) => {
  return (
    <div className="bg-gradient-to-br from-white to-gray-100 rounded-xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 border-l-4 border-custom-green relative overflow-hidden">
      {/* Efeito de brilho no canto */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-portal-light/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 flex items-start gap-4">
        <div className="bg-custom-green p-3 rounded-lg shadow-md">
          <Tv className="w-6 h-6 text-white" />
        </div>
        
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">{episode.name}</h3>
              <p className="text-custom-green font-semibold">{episode.episode}</p>
              <p className="text-sm text-gray-600 mt-1">
                {episode.characters.length} characters
              </p>
            </div>
            <p className="text-gray-500 mt-2 md:mt-0 font-medium">{episode.air_date}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EpisodeCard;