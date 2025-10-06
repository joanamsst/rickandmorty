import React, { useState, useEffect } from 'react';
import { X, User, Globe, MapPin, Calendar } from 'lucide-react';

const CharacterModal = ({ character, onClose }) => {
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEpisodes = async () => {
      try {
        const episodePromises = character.episode
          .slice(0, 5)
          .map(url => fetch(url).then(res => res.json()));
        
        const episodesData = await Promise.all(episodePromises);
        setEpisodes(episodesData);
      } catch (error) {
        console.error('Error fetching episodes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEpisodes();
  }, [character]);

  const statusColors = {
    Alive: 'bg-green-100 text-green-800 border-green-300',
    Dead: 'bg-red-100 text-red-800 border-red-300',
    unknown: 'bg-gray-100 text-gray-800 border-gray-300',
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50 backdrop-blur-sm" 
      onClick={onClose}
    >
      <div 
        className="bg-gradient-to-br from-white to-gray-50 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" 
        onClick={e => e.stopPropagation()}
      >
        {/* Header com imagem */}
        <div className="relative">
          <div className="h-64 bg-gradient-to-br from-custom-green to-portal overflow-hidden">
            <img 
              src={character.image} 
              alt={character.name} 
              className="w-full h-full object-cover opacity-80 mix-blend-overlay" 
            />
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
          >
            <X className="w-6 h-6 text-gray-800" />
          </button>
          
          {/* Imagem da personagem sobreposta */}
          <div className="absolute -bottom-16 left-8">
            <img 
              src={character.image} 
              alt={character.name}
              className="w-32 h-32 rounded-2xl border-4 border-white shadow-xl"
            />
          </div>
        </div>
        
        {/* Conteúdo */}
        <div className="p-8 pt-20">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-2">
                {character.name}
              </h2>
              <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold border-2 ${statusColors[character.status]}`}>
                {character.status}
              </span>
            </div>
          </div>
          
          {/* Grid de informações */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl shadow-md border-l-4 border-blue-500">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-blue-500 p-2 rounded-lg">
                  <User className="w-5 h-5 text-white" />
                </div>
                <p className="text-blue-900 text-sm font-bold uppercase tracking-wide">Species</p>
              </div>
              <p className="text-gray-800 font-semibold text-lg">{character.species}</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl shadow-md border-l-4 border-purple-500">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-purple-500 p-2 rounded-lg">
                  <User className="w-5 h-5 text-white" />
                </div>
                <p className="text-purple-900 text-sm font-bold uppercase tracking-wide">Gender</p>
              </div>
              <p className="text-gray-800 font-semibold text-lg">{character.gender}</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl shadow-md border-l-4 border-custom-green">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-custom-green p-2 rounded-lg">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <p className="text-green-900 text-sm font-bold uppercase tracking-wide">Origin</p>
              </div>
              <p className="text-gray-800 font-semibold text-lg">{character.origin.name}</p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl shadow-md border-l-4 border-orange-500">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-orange-500 p-2 rounded-lg">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <p className="text-orange-900 text-sm font-bold uppercase tracking-wide">Location</p>
              </div>
              <p className="text-gray-800 font-semibold text-lg">{character.location.name}</p>
            </div>
          </div>

          {/* Episódios */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-xl shadow-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-custom-green p-2 rounded-lg">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">
                Featured Episodes
              </h3>
            </div>
            {loading ? (
              <p className="text-gray-600">Loading episodes...</p>
            ) : (
              <div className="space-y-3">
                {episodes.map(ep => (
                  <div key={ep.id} className="bg-white p-4 rounded-lg shadow hover:shadow-md transition-shadow border-l-4 border-portal">
                    <p className="font-bold text-gray-800 text-lg">
                      {ep.episode} - {ep.name}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">{ep.air_date}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterModal;