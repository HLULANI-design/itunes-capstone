/**
 * JWT Authentication Middleware
 * 
 * Provides secure API access through JSON Web Tokens
 * Features:
 * - Token generation for frontend authentication
 * - Token verification middleware for protected routes
 * - Error handling for expired/invalid tokens
 * - Configurable JWT secret via environment variables
 */

const jwt = require('jsonwebtoken');

// JWT secret - use environment variable in production
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';

/**
 * Generate a JWT token for API access
 * 
 * Since we don't have user authentication (as per requirements),
 * we create a simple token that identifies API requests from our frontend
 * 
 * @returns {string} JWT token valid for 24 hours
 */
const generateToken = () => {
  const payload = {
    app: 'itunes-capstone',
    timestamp: Date.now()
  };
  
  return jwt.sign(payload, JWT_SECRET, { 
    expiresIn: '24h' // Token expires in 24 hours
  });
};

/**
 * Middleware to verify JWT token
 * This secures our API endpoints as required by the project specifications
 */
const verifyToken = (req, res, next) => {
  // Get token from header
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      error: 'Access denied',
      message: 'No token provided. Please include a valid JWT token in the Authorization header.'
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    console.error('Token verification error:', error.message);
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        error: 'Token expired',
        message: 'Your session has expired. Please get a new token.'
      });
    }
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(403).json({
        error: 'Invalid token',
        message: 'The provided token is invalid.'
      });
    }

    return res.status(500).json({
      error: 'Token verification failed',
      message: 'An error occurred while verifying your token.'
    });
  }
};

module.exports = {
  generateToken,
  verifyToken,
  JWT_SECRET
};