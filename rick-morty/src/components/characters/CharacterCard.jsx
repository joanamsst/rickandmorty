import React from 'react';
import { Heart } from 'lucide-react';
import { STATUS_COLORS } from '../../utils/constants';

const CharacterCard = ({ character, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <div 
      className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105"
      onClick={onClick}
    >
      <div className="relative">
        <img 
          src={character.image} 
          alt={character.name}
          className="w-full h-64 object-cover"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(character.id);
          }}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-lg hover:bg-red-50 transition-colors"
        >
          <Heart 
            className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
          />
        </button>
        <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-white text-sm font-semibold ${STATUS_COLORS[character.status]}`}>
          {character.status}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{character.name}</h3>
        <p className="text-gray-600 text-sm mb-1">
          <span className="font-semibold">Species:</span> {character.species}
        </p>
        <p className="text-gray-600 text-sm">
          <span className="font-semibold">Location:</span> {character.location.name}
        </p>
      </div>
    </div>
  );
};

export default CharacterCard;