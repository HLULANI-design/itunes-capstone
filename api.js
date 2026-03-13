import axios from 'axios';

/**
 * API Service Module
 * 
 * Handles all communication with the backend API
 * Features:
 * - JWT token management for secure API access
 * - iTunes search functionality
 * - Error handling and retry logic
 * - Axios instance configuration
 */

// Backend API configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 second timeout
});

// Global storage for JWT authentication token
let authToken = null;

/**
 * Get JWT authentication token from backend
 * Tokens are cached to avoid unnecessary API calls
 * @returns {string} JWT token for API authorization
 */
export const getAuthToken = async () => {
  try {
    if (!authToken) {
      const response = await axios.get(`${API_BASE_URL}/auth/token`);
      authToken = response.data.token;
      
      // Set default authorization header for future requests
      api.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
    }
    return authToken;
  } catch (error) {
    console.error('Error getting auth token:', error);
    throw new Error('Failed to get authentication token');
  }
};

// Search iTunes API
export const searchItunes = async (searchTerm, mediaType = 'all') => {
  try {
    // Ensure we have a valid token
    await getAuthToken();
    
    const response = await api.get('/search', {
      params: {
        term: searchTerm,
        media: mediaType,
        limit: 50
      }
    });
    
    return response.data;
  } catch (error) {
    console.error('iTunes search error:', error);
    
    // Handle different error types
    if (error.response) {
      // Server responded with error status
      throw new Error(error.response.data.message || 'Search failed');
    } else if (error.request) {
      // Request was made but no response received
      throw new Error('Unable to connect to server. Please check your connection.');
    } else {
      // Something else happened
      throw new Error('An unexpected error occurred');
    }
  }
};

// Get available media types
export const getMediaTypes = async () => {
  try {
    const response = await api.get('/media-types');
    return response.data.mediaTypes;
  } catch (error) {
    console.error('Error getting media types:', error);
    // Return default media types if API fails
    return [
      { value: 'all', label: 'All' },
      { value: 'movie', label: 'Movies' },
      { value: 'podcast', label: 'Podcasts' },
      { value: 'music', label: 'Music' },
      { value: 'audiobook', label: 'Audiobooks' },
      { value: 'shortFilm', label: 'Short Films' },
      { value: 'tvShow', label: 'TV Shows' },
      { value: 'software', label: 'Software' },
      { value: 'ebook', label: 'eBooks' }
    ];
  }
};

export default api;