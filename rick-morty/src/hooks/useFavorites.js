import { useState, useEffect } from 'react';
import { STORAGE_KEYS } from '../utils/constants';

/**
 * Hook customizado para gerir favoritos com localStorage
 */
export const useFavorites = () => {
  const [favorites, setFavorites] = useState(new Set());

  // Carregar favoritos do localStorage ao iniciar
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.FAVORITES);
      if (stored) {
        setFavorites(new Set(JSON.parse(stored)));
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  }, []);

  // Guardar favoritos no localStorage sempre que mudam
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.FAVORITES, 
        JSON.stringify([...favorites])
      );
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(id)) {
        newFavorites.delete(id);
      } else {
        newFavorites.add(id);
      }
      return newFavorites;
    });
  };

  const isFavorite = (id) => favorites.has(id);

  return {
    favorites,
    toggleFavorite,
    isFavorite,
    favoritesCount: favorites.size,
  };
};