import React, { useState, useEffect } from 'react';
import Header from './components/common/Header';
import Navigation from './components/common/Navigation';
import CharacterCard from './components/characters/CharacterCard';
import CharacterModal from './components/characters/CharacterModal';
import CharacterFilters from './components/characters/CharacterFilters';
import EpisodeList from './components/episodes/EpisodeList';
import LocationList from './components/locations/LocationList';
import Pagination from './components/common/Pagination';
import Loading from './components/common/Loading';
import { useFavorites } from './hooks/useFavorites';
import { getCharacters, getEpisodes, getLocations } from './services/api';
import { TABS } from './utils/constants';
import { Heart } from 'lucide-react';
import Footer from './components/common/Footer';

function App() {
  const [activeTab, setActiveTab] = useState(TABS.CHARACTERS);
  
  // Characters state
  const [characters, setCharacters] = useState([]);
  const [loadingCharacters, setLoadingCharacters] = useState(false);
  const [charactersPage, setCharactersPage] = useState(1);
  const [charactersTotalPages, setCharactersTotalPages] = useState(1);
  const [filters, setFilters] = useState({ name: '', status: '' });
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  // Favorites
  const { favorites, toggleFavorite, favoritesCount } = useFavorites();

  // Episodes state
  const [episodes, setEpisodes] = useState([]);
  const [loadingEpisodes, setLoadingEpisodes] = useState(false);
  const [episodesPage, setEpisodesPage] = useState(1);
  const [episodesTotalPages, setEpisodesTotalPages] = useState(1);

  // Locations state
  const [locations, setLocations] = useState([]);
  const [loadingLocations, setLoadingLocations] = useState(false);
  const [locationsPage, setLocationsPage] = useState(1);
  const [locationsTotalPages, setLocationsTotalPages] = useState(1);

  // Fetch Characters
  useEffect(() => {
    const fetchCharacters = async () => {
      setLoadingCharacters(true);
      try {
        const data = await getCharacters(charactersPage, filters);
        setCharacters(data.results || []);
        setCharactersTotalPages(data.info?.pages || 1);
      } catch (error) {
        console.error('Error fetching characters:', error);
        setCharacters([]);
      } finally {
        setLoadingCharacters(false);
      }
    };

    if (activeTab === TABS.CHARACTERS) {
      fetchCharacters();
    }
  }, [activeTab, charactersPage, filters]);

  // Fetch Episodes
  useEffect(() => {
    const fetchEpisodes = async () => {
      setLoadingEpisodes(true);
      try {
        const data = await getEpisodes(episodesPage);
        setEpisodes(data.results || []);
        setEpisodesTotalPages(data.info?.pages || 1);
      } catch (error) {
        console.error('Error fetching episodes:', error);
      } finally {
        setLoadingEpisodes(false);
      }
    };

    if (activeTab === TABS.EPISODES) {
      fetchEpisodes();
    }
  }, [activeTab, episodesPage]);

  // Fetch Locations
  useEffect(() => {
    const fetchLocations = async () => {
      setLoadingLocations(true);
      try {
        const data = await getLocations(locationsPage);
        setLocations(data.results || []);
        setLocationsTotalPages(data.info?.pages || 1);
      } catch (error) {
        console.error('Error fetching locations:', error);
      } finally {
        setLoadingLocations(false);
      }
    };

    if (activeTab === TABS.LOCATIONS) {
      fetchLocations();
    }
  }, [activeTab, locationsPage]);

  // Handle filter changes
  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setCharactersPage(1); // Reset to page 1 when filtering
  };

  // Handle tab change
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    // Reset pages when changing tabs
    if (tab === TABS.CHARACTERS) setCharactersPage(1);
    if (tab === TABS.EPISODES) setEpisodesPage(1);
    if (tab === TABS.LOCATIONS) setLocationsPage(1);
  };

  // Get favorite characters
  // Estado para guardar TODOS os personagens favoritos
const [allFavoriteCharacters, setAllFavoriteCharacters] = useState([]);

// Buscar personagens favoritos quando a tab muda para Favorites
useEffect(() => {
  const fetchFavorites = async () => {
    if (activeTab === TABS.FAVORITES && favorites.size > 0) {
      setLoadingCharacters(true);
      try {
        // Buscar todos os IDs de favoritos
        const favoriteIds = Array.from(favorites);
        const response = await fetch(`https://rickandmortyapi.com/api/character/${favoriteIds.join(',')}`);
        const data = await response.json();
        
        // A API retorna um objeto se for 1 personagem, ou array se forem vários
        setAllFavoriteCharacters(Array.isArray(data) ? data : [data]);
      } catch (error) {
        console.error('Error fetching favorites:', error);
        setAllFavoriteCharacters([]);
      } finally {
        setLoadingCharacters(false);
      }
    }
  };

  fetchFavorites();
}, [activeTab, favorites]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      <Header />
      
      <Navigation 
        activeTab={activeTab} 
        onTabChange={handleTabChange} 
        favoritesCount={favoritesCount} 
      />

      <main className="container mx-auto px-4 py-8">
        {/* Characters Tab */}
        {activeTab === TABS.CHARACTERS && (
          <>
            <CharacterFilters filters={filters} onFilterChange={handleFilterChange} />
            
            {loadingCharacters ? (
              <Loading />
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
                  {characters.length > 0 ? (
                    characters.map(character => (
                      <CharacterCard
                        key={character.id}
                        character={character}
                        isFavorite={favorites.has(character.id)}
                        onToggleFavorite={toggleFavorite}
                        onClick={() => setSelectedCharacter(character)}
                      />
                    ))
                  ) : (
                    <div className="col-span-full text-center py-12">
                      <p className="text-gray-600 text-lg">No characters found</p>
                    </div>
                  )}
                </div>

                {charactersTotalPages > 1 && (
                  <Pagination
                    currentPage={charactersPage}
                    totalPages={charactersTotalPages}
                    onPageChange={setCharactersPage}
                  />
                )}
              </>
            )}
          </>
        )}

        {/* Episodes Tab */}
        {activeTab === TABS.EPISODES && (
          <EpisodeList
            episodes={episodes}
            loading={loadingEpisodes}
            page={episodesPage}
            totalPages={episodesTotalPages}
            onPageChange={setEpisodesPage}
          />
        )}

        {/* Locations Tab */}
        {activeTab === TABS.LOCATIONS && (
          <LocationList
            locations={locations}
            loading={loadingLocations}
            page={locationsPage}
            totalPages={locationsTotalPages}
            onPageChange={setLocationsPage}
          />
        )}

        {/* Favorites Tab */}
        {activeTab === TABS.FAVORITES && (
          <>
            {loadingCharacters ? (
              <Loading />
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {allFavoriteCharacters.length > 0 ? (
                    allFavoriteCharacters.map(character => (
                      <CharacterCard
                        key={character.id}
                        character={character}
                        isFavorite={true}
                        onToggleFavorite={toggleFavorite}
                        onClick={() => setSelectedCharacter(character)}
                      />
                    ))
                  ) : (
                    <div className="col-span-full flex flex-col items-center justify-center py-20">
                      <div className="relative">
                        <div className="absolute inset-0 bg-portal/20 blur-3xl rounded-full"></div>
                        <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border-2 border-white/20 rounded-3xl p-12 shadow-2xl">
                          <div className="flex flex-col items-center gap-6">
                            <div className="relative">
                              <Heart className="w-24 h-24 text-white/40 animate-pulse" strokeWidth={1.5} />
                              <div className="absolute inset-0 bg-portal-light/20 blur-2xl rounded-full"></div>
                            </div>
                            <div className="text-center space-y-3">
                              <h3 className="text-3xl font-bold text-white font-rick">No Favorite Characters Yet</h3>
                              <p className="text-white/80 text-lg max-w-md">
                                Click the heart icon on any character to add them to your favorites and build your multiverse crew!
                              </p>
                            </div>
                            <button
                              onClick={() => setActiveTab(TABS.CHARACTERS)}
                              className="mt-4 px-8 py-3 bg-custom-green hover:bg-custom-green/80 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
                            >
                              Explore Characters
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </>
        )}
      </main>
 <Footer />

      {/* Character Modal */}
      {selectedCharacter && (
        <CharacterModal
          character={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
        />
      )}
    </div>
  );
}

export default App;