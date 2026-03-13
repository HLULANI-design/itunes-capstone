/**
 * iTunes Capstone Backend Server
 * 
 * Express.js server that provides:
 * - iTunes Search API integration with JWT security
 * - CORS-enabled endpoints for React frontend
 * - RESTful API architecture
 * - Environment configuration support
 */

const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Load environment variables

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware configuration
app.use(cors());                    // Enable Cross-Origin Resource Sharing
app.use(express.json());           // Parse JSON request bodies

// API Routes
app.use('/api', require('./routes/search'));     // iTunes search endpoints
app.use('/api/auth', require('./routes/auth'));  // JWT authentication endpoints

// Health check endpoint for monitoring
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'iTunes Capstone Backend is running!',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
