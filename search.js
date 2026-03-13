/**
 * iTunes Search API Routes
 * 
 * Handles all iTunes Store and Apple Books search functionality
 * Features:
 * - JWT-protected search endpoints
 * - iTunes API integration with error handling
 * - Data transformation and filtering
 * - Mock data fallback for development/testing
 * - Support for multiple media types
 */

const express = require('express');
const axios = require('axios');
const { verifyToken } = require('../middleware/auth');
const router = express.Router();

// iTunes Search API base URL
const ITUNES_API_BASE = 'https://itunes.apple.com/search';

/**
 * GET /api/search
 * 
 * Main search endpoint for iTunes Store and Apple Books content
 * 
 * Security: Protected by JWT token verification
 * 
 * Query Parameters:
 * @param {string} term - Search term (required)
 * @param {string} media - Media type filter (optional, defaults to 'all')
 * @param {number} limit - Number of results (optional, defaults to 50, max 200)
 * 
 * Returns:
 * - Formatted iTunes search results
 * - Album/track information with artwork, pricing, etc.
 * - Error handling for network issues and invalid requests
 */
router.get('/search', verifyToken, async (req, res) => {
  try {
    const { term, media = 'all', limit = 50 } = req.query;
    
    // Validate required parameters
    if (!term || term.trim() === '') {
      return res.status(400).json({
        error: 'Search term is required',
        message: 'Please provide a search term'
      });
    }

    console.log('Search request:', { term, media });

    // Real iTunes API call
    const params = {
      term: term.trim(),
      limit: Math.min(parseInt(limit) || 50, 200),
      country: 'US',
      lang: 'en_us'
    };

    if (media && media !== 'all') {
      params.media = media;
    }

    console.log('Searching iTunes API with params:', params);
    const response = await axios.get(ITUNES_API_BASE, { params });

    const results = response.data.results.map(item => ({
      trackId: item.trackId || item.collectionId,
      trackName: item.trackName || item.collectionName,
      collectionName: item.collectionName,
      artistName: item.artistName,
      artworkUrl100: item.artworkUrl100,
      artworkUrl600: item.artworkUrl100 ? item.artworkUrl100.replace('100x100', '600x600') : null,
      releaseDate: item.releaseDate,
      primaryGenreName: item.primaryGenreName,
      trackPrice: item.trackPrice || item.collectionPrice,
      currency: item.currency || 'USD',
      trackViewUrl: item.trackViewUrl,
      kind: item.kind,
      wrapperType: item.wrapperType
    }));

    res.json({
      success: true,
      resultCount: results.length,
      searchTerm: term,
      mediaType: media,
      results: results
    });

  } catch (error) {
    console.error('iTunes API search error:', error.message);
    console.error('Full error:', error);
    
    // Handle different error types
    if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      return res.status(503).json({
        error: 'Service unavailable',
        message: 'Unable to connect to iTunes API. Please try again later.'
      });
    }

    if (error.response && error.response.status === 400) {
      return res.status(400).json({
        error: 'Invalid search parameters',
        message: 'Please check your search term and media type.'
      });
    }

    // Generic error response
    res.status(500).json({
      error: 'Search failed',
      message: 'An error occurred while searching. Please try again.'
    });
  }
});

/**
 * GET /api/media-types
 * Get available media types for search
 */
router.get('/media-types', (req, res) => {
  const mediaTypes = [
    { value: 'all', label: 'All', description: 'Search all content types' },
    { value: 'movie', label: 'Movies', description: 'Feature films and movies' },
    { value: 'podcast', label: 'Podcasts', description: 'Audio and video podcasts' },
    { value: 'music', label: 'Music', description: 'Songs, albums, and music videos' },
    { value: 'audiobook', label: 'Audiobooks', description: 'Spoken audio books' },
    { value: 'shortFilm', label: 'Short Films', description: 'Short format videos' },
    { value: 'tvShow', label: 'TV Shows', description: 'Television series and episodes' },
    { value: 'software', label: 'Software', description: 'Mac and iOS applications' },
    { value: 'ebook', label: 'eBooks', description: 'Digital books and publications' }
  ];

  res.json({
    success: true,
    mediaTypes: mediaTypes
  });
});

module.exports = router;