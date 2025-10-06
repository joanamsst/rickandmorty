import { API_BASE_URL, ENDPOINTS } from '../utils/constants';

/**
 * Serviço genérico para fazer requests à API
 */
const fetchFromAPI = async (endpoint, params = {}) => {
  try {
    const queryString = new URLSearchParams(params).toString();
    const url = `${API_BASE_URL}${endpoint}${queryString ? `?${queryString}` : ''}`;
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

/**
 * Buscar personagens com filtros
 */
export const getCharacters = async (page = 1, filters = {}) => {
  const params = { page, ...filters };
  return fetchFromAPI(ENDPOINTS.CHARACTERS, params);
};

/**
 * Buscar episódios
 */
export const getEpisodes = async (page = 1) => {
  return fetchFromAPI(ENDPOINTS.EPISODES, { page });
};

/**
 * Buscar localizações
 */
export const getLocations = async (page = 1) => {
  return fetchFromAPI(ENDPOINTS.LOCATIONS, { page });
};