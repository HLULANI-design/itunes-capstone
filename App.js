import React, { useState, useEffect } from 'react';
import { Container, Navbar, Alert } from 'react-bootstrap';
import SearchForm from './components/SearchForm';
import SearchResults from './components/SearchResults';
import Favourites from './components/Favourites';
import { searchItunes } from './services/api';
import './App.css';

/**
 * Main App Component
 * 
 * This is the root component that manages the application state and
 * orchestrates communication between child components.
 * 
 * Features:
 * - iTunes search functionality with JWT authentication
 * - Favorites management (add/remove items)
 * - Error handling and loading states
 * - Responsive design with Bootstrap components
 */
function App() {
  // State management for application data
  const [searchResults, setSearchResults] = useState([]);     // iTunes search results
  const [favorites, setFavorites] = useState([]);            // User's favorite items
  const [loading, setLoading] = useState(false);             // Loading state for searches
  const [error, setError] = useState(null);                  // Error messages

  /**
   * Add item to favorites list
   * Prevents duplicate entries by checking if item already exists
   * @param {Object} item - iTunes item to add to favorites
   */
  const addToFavorites = (item) => {
    if (!favorites.find(fav => fav.trackId === item.trackId)) {
      setFavorites([...favorites, item]);
    }
  };

  /**
   * Remove item from favorites list
   * @param {number} trackId - ID of the track to remove
   */
  const removeFromFavorites = (trackId) => {
    setFavorites(favorites.filter(fav => fav.trackId !== trackId));
  };

  /**
   * Check if an item is already in favorites
   * @param {number} trackId - ID of the track to check
   * @returns {boolean} True if item is in favorites
   */
  const isFavorite = (trackId) => {
    return favorites.some(fav => fav.trackId === trackId);
  };

  /**
   * Handle search request
   * Calls the backend API with JWT authentication
   * Manages loading states and error handling
   * @param {string} searchTerm - User's search query
   * @param {string} mediaType - Selected media type (music, movies, etc.)
   */
  const handleSearch = async (searchTerm, mediaType) => {
    setLoading(true);
    setError(null);
    
    try {
      // Call secured API endpoint with JWT token
      const data = await searchItunes(searchTerm, mediaType);
      setSearchResults(data.results || []);
      
      // Show user-friendly message if no results found
      if (data.results.length === 0) {
        setError('No results found. Try a different search term or media type.');
      }
    } catch (error) {
      console.error('Search error:', error);
      setError(error.message);
      setSearchResults([]);
    }
    
    setLoading(false);
  };

  return (
    <div className="App">
      {/* Navigation */}
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-0">
        <Container>
          <Navbar.Brand href="#home">
            <i className="bi bi-music-note-beamed me-2"></i>
            iTunes Search
          </Navbar.Brand>
        </Container>
      </Navbar>

      {/* Search Form */}
      <SearchForm onSearch={handleSearch} loading={loading} />

      <Container>
        {/* Error Alert */}
        {error && (
          <Alert variant="danger" dismissible onClose={() => setError(null)}>
            <Alert.Heading>Search Error</Alert.Heading>
            {error}
          </Alert>
        )}

        {/* Search Results */}
        {searchResults.length > 0 && (
          <SearchResults 
            results={searchResults}
            onAddToFavorites={addToFavorites}
            onRemoveFromFavorites={removeFromFavorites}
            isFavorite={isFavorite}
          />
        )}

        {/* Favorites */}
        <Favourites 
          favorites={favorites}
          onRemoveFromFavorites={removeFromFavorites}
        />
      </Container>
    </div>
  );
}

export default App;