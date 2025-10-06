import React from 'react';
import { MapPin } from 'lucide-react';

const LocationCard = ({ location }) => {
  return (
    <div className="bg-gradient-to-br from-white to-gray-100 rounded-xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition-all duration-300 border-l-4 border-portal relative overflow-hidden">
      {/* Efeito de brilho no canto */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-300/20 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 flex items-start gap-4">
        <div className="bg-portal p-3 rounded-lg shadow-md">
          <MapPin className="w-6 h-6 text-white" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-3">{location.name}</h3>
          <div className="flex flex-wrap gap-4 text-sm">
            <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-semibold">
              <span className="font-bold">Type:</span> {location.type}
            </span>
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">
              <span className="font-bold">Dimension:</span> {location.dimension}
            </span>
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
              <span className="font-bold">Residents:</span> {location.residents.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationCard;