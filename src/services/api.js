import axios from 'axios';

/**
 * API service for OMDb API integration
 */

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_OMDB_BASE_URL;

/**
 * Create axios instance with base configuration
 */
const apiClient = axios.create({
  baseURL: BASE_URL,
  params: {
    apikey: API_KEY,
  },
});

/**
 * Search movies by title
 * @param {string} searchTerm - Movie title to search
 * @param {number} page - Page number (optional)
 * @returns {Promise} - API response
 */
export const searchMovies = async (searchTerm, page = 1) => {
  try {
    const response = await apiClient.get('', {
      params: {
        s: searchTerm,
        page: page,
      },
    });

    if (response.data.Response === 'False') {
      throw new Error(response.data.Error || 'No movies found');
    }

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.Error || error.message || 'Failed to fetch movies');
  }
};

/**
 * Get movie details by IMDb ID
 * @param {string} imdbID - IMDb ID of the movie
 * @returns {Promise} - API response
 */
export const getMovieDetails = async (imdbID) => {
  try {
    const response = await apiClient.get('', {
      params: {
        i: imdbID,
      },
    });

    if (response.data.Response === 'False') {
      throw new Error(response.data.Error || 'Movie not found');
    }

    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.Error || error.message || 'Failed to fetch movie details');
  }
};
